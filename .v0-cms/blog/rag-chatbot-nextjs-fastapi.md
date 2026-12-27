---
title: How to build a RAG chatbot with Next.js and FastAPI
description: "A practical walkthrough of building a RAG chatbot with Next.js and FastAPI: ingestion, embeddings, retrieval, streaming and deployment."
date: '2026-12-27'
status: draft
tags:
  - Next.js
  - FastAPI
  - RAG
  - AI
---

Retrieval-augmented generation (RAG) lets a chatbot answer from your own documents instead of relying only on what a language model memorised during training. The pattern has three moving parts: an ingestion pipeline, a retrieval step and a generation step.

This guide splits those parts across two services that fit each job. FastAPI handles document processing, embeddings and model calls in Python. Next.js provides the streaming chat interface and keeps API keys on the server.

## Architecture at a glance

1. **Ingestion** — documents are parsed, split into chunks, embedded and stored in a vector database.
2. **Retrieval** — a user question is embedded and matched against stored chunks.
3. **Generation** — the retrieved chunks and the question are passed to an LLM as context, and the answer streams back to the UI.

Keeping ingestion separate from chat means you can re-index content on a schedule without touching the user-facing request path.

## 1. Set up the Next.js chat route

Start with a route handler that keeps the FastAPI URL and any provider keys out of the browser:

```ts
// app/api/chat/route.ts
import { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const body = await request.json();

  const upstream = await fetch(`${process.env.AI_SERVICE_URL}/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.AI_SERVICE_TOKEN}`,
    },
    body: JSON.stringify({ question: body.question, history: body.history ?? [] }),
  });

  if (!upstream.ok || !upstream.body) {
    return Response.json({ error: "The assistant is unavailable." }, { status: 502 });
  }

  return new Response(upstream.body, {
    headers: {
      "Content-Type": upstream.headers.get("Content-Type") ?? "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
```

The browser only talks to `/api/chat`. The service token and model provider key never leave the server.

## 2. Ingest documents in FastAPI

Install the packages you need for the service. The exact vector store client depends on where you host embeddings.

```bash
pip install fastapi uvicorn pydantic openai pgvector sqlalchemy
```

A minimal ingestion endpoint:

```python
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import AsyncOpenAI

router = APIRouter()
client = AsyncOpenAI()

CHUNK_SIZE = 800
CHUNK_OVERLAP = 120

class DocumentIn(BaseModel):
    title: str
    text: str

def chunk_text(text: str) -> list[str]:
    chunks: list[str] = []
    start = 0
    while start < len(text):
        end = start + CHUNK_SIZE
        chunks.append(text[start:end].strip())
        start = end - CHUNK_OVERLAP
    return [chunk for chunk in chunks if chunk]

@router.post("/ingest")
async def ingest(document: DocumentIn):
    chunks = chunk_text(document.text)
    if not chunks:
        raise HTTPException(status_code=400, detail="Document is empty")

    response = await client.embeddings.create(
        model="text-embedding-3-small",
        input=chunks,
    )

    rows = [
        {"title": document.title, "content": chunk, "embedding": item.embedding}
        for chunk, item in zip(chunks, response.data)
    ]
    # Store rows in pgvector (or Pinecone, ChromaDB, Supabase Vector).
    return {"chunks_indexed": len(rows)}
```

A few practical notes on chunking:

- Split on headings or paragraphs before falling back to fixed-size chunks.
- Store the document title and URL with each chunk so answers can cite a source.
- Keep chunk size around 600–1,000 characters for support-style content, then tune against real questions.

## 3. Retrieve and generate

The chat endpoint embeds the question, finds the closest chunks and asks the model to answer using only that context.

```python
from fastapi.responses import StreamingResponse
from sqlalchemy import text

class ChatIn(BaseModel):
    question: str
    history: list[dict] = []

@router.post("/chat")
async def chat(payload: ChatIn):
    embedding = (await client.embeddings.create(
        model="text-embedding-3-small",
        input=[payload.question],
    )).data[0].embedding

    # Replace with your session/engine setup.
    result = await session.execute(
        text(
            """
            SELECT title, content
            FROM document_chunks
            ORDER BY embedding <=> :embedding
            LIMIT 4
            """
        ),
        {"embedding": embedding},
    )
    matches = result.fetchall()
    context = "\n\n".join(f"[{row.title}] {row.content}" for row in matches)

    messages = [
        {"role": "system", "content": (
            "Answer using only the context below. If the context does not contain "
            "the answer, say you do not know and suggest contacting support.\n\n"
            f"Context:\n{context}"
        )},
        *payload.history[-6:],
        {"role": "user", "content": payload.question},
    ]

    async def stream():
        response = await client.chat.completions.create(
            model="gpt-4o-mini",
            messages=messages,
            stream=True,
        )
        async for event in response:
            delta = event.choices[0].delta.content
            if delta:
                yield delta

    return StreamingResponse(stream(), media_type="text/plain; charset=utf-8")
```

Two rules keep answers grounded:

- Tell the model to say "I don't know" when the context is insufficient.
- Include source names in the context so the UI can show citations.

## 4. Build the chat UI in Next.js

A small client component can stream chunks as they arrive:

```tsx
"use client";

import { useState } from "react";

export function ChatBox() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function ask() {
    if (!question.trim() || isLoading) return;
    setIsLoading(true);
    setAnswer("");

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });

    if (!response.ok || !response.body) {
      setAnswer("The assistant is unavailable. Please try again.");
      setIsLoading(false);
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      setAnswer((current) => current + decoder.decode(value, { stream: true }));
    }

    setIsLoading(false);
  }

  return (
    <div>
      <textarea
        value={question}
        onChange={(event) => setQuestion(event.target.value)}
        aria-label="Ask a question"
      />
      <button type="button" onClick={ask} disabled={isLoading}>
        {isLoading ? "Thinking…" : "Ask"}
      </button>
      <output aria-live="polite">{answer}</output>
    </div>
  );
}
```

For production, replace the simple reader with conversation history, markdown rendering, source links and request cancellation.

## 5. Evaluate before launch

- Build a list of real questions and expected answers, including questions the documents cannot answer.
- Check retrieval separately from generation: are the right chunks being returned?
- Test permission boundaries: users should only retrieve documents they are allowed to see.
- Add rate limiting and logging around the chat endpoint.

## Deployment notes

Host FastAPI as its own service with environment variables for the model provider and vector database. Deploy Next.js on Vercel and point `AI_SERVICE_URL` at the FastAPI domain. Because both services are stateless, ingestion can run as a scheduled job without affecting chat availability.

RAG is an iterative system: the first version is rarely the best. Ship a small, grounded workflow, review real questions, then improve chunking, retrieval and prompts based on what fails.
