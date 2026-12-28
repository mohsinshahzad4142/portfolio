"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { Bot, Send, Sparkles, User } from "lucide-react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  contactRequired?: boolean;
};

const initialMessages: ChatMessage[] = [
  {
    role: "assistant",
    content: "Ask me about the projects, skills, or services listed in the portfolio. If I can’t verify an answer from that information, I’ll point you to the contact form.",
  },
];

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSend(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = input.trim();
    if (!content || loading) return;

    const nextMessages = [...messages, { role: "user" as const, content }].slice(-12);
    setMessages(nextMessages);
    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, content: messageContent }) => ({ role, content: messageContent })),
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "Unable to send your message right now.");
        setMessages((current) => current.filter((message, index) => index !== current.length - 1));
        return;
      }

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: data.reply,
          contactRequired: Boolean(data.contactRequired),
        },
      ]);
    } catch {
      setError("Chat is temporarily unavailable. Please try again shortly.");
      setMessages((current) => current.filter((message, index) => index !== current.length - 1));
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 pt-28 pb-12 flex flex-col">
        <div className="mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-xs">
            <Sparkles size={14} aria-hidden="true" /> Portfolio assistant
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Ask about the portfolio</h1>
          <p className="text-slate-400 text-sm leading-relaxed">Answers are limited to published portfolio information. If something isn’t listed, you can contact Mohsin directly.</p>
        </div>

        <section aria-label="Portfolio assistant conversation" className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between min-h-[450px] shadow-xl">
          <div aria-live="polite" aria-relevant="additions text" className="space-y-4 overflow-y-auto pr-2 max-h-[50vh]">
            {messages.map((message, index) => (
              <div key={`${message.role}-${index}`} className={`flex items-start gap-3 ${message.role === "user" ? "flex-row-reverse" : ""}`}>
                <div aria-hidden="true" className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs ${message.role === "user" ? "bg-blue-600 text-white" : "bg-slate-800 text-blue-400 border border-slate-700"}`}>
                  {message.role === "user" ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed ${message.role === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-tl-none"}`}>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.contactRequired && (
                    <Link href="/contact" className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400">
                      Open contact form
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {loading && <p role="status" className="text-slate-400 text-sm">Checking the portfolio information…</p>}
          </div>

          {error && <p role="alert" className="mt-3 text-sm text-rose-300">{error}</p>}

          <form onSubmit={handleSend} className="mt-4 pt-4 border-t border-slate-800 flex gap-2">
            <label htmlFor="portfolio-chat-message" className="sr-only">Your question</label>
            <input
              id="portfolio-chat-message"
              type="text"
              value={input}
              maxLength={700}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask about projects, skills, or services…"
              autoComplete="off"
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500"
            />
            <button type="submit" disabled={loading || !input.trim()} className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md disabled:cursor-not-allowed disabled:opacity-50">
              <Send size={14} aria-hidden="true" /> Send
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
