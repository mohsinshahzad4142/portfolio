"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/923464301992?text=Hi%20Muhammad%20Mohsin,%20I%20want%20to%20discuss%20a%20project!";

const MAX_HISTORY = 12;

type ChatMessage = {
  role: "user" | "assistant";
  text: string;
  contactRequired?: boolean;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    role: "assistant",
    text: "Hi! I am Muhammad Mohsin Shahzad's AI assistant. Ask me about his skills, projects, services, or pricing.",
  },
];

function getBuiltInAnswer(question: string): string {
  const matches = (pattern: RegExp) => pattern.test(question.toLowerCase());

  if (matches(/\b(mern|mongo|mongodb|express|node|nodejs)\b/)) {
    return "Yes! Mohsin has rich expertise in the MERN stack (MongoDB, Express.js, React, Node.js). He builds custom REST APIs, authentication flows, and dynamic databases.";
  }
  if (matches(/\b(next|nextjs|react|frontend|tailwind|typescript|ui)\b/)) {
    return "Mohsin specializes in modern Next.js (App Router), React, TypeScript, and Tailwind CSS to build ultra-fast, SEO-optimized web applications with strong Core Web Vitals.";
  }
  if (matches(/\b(ai|bot|chatbot|agent|agents|fastapi|python|llm|automation)\b/)) {
    return "Mohsin builds AI-powered web apps, autonomous agents, and microservices using Python (FastAPI), OpenAI API, Claude, and custom prompt engines.";
  }
  if (matches(/\b(wordpress|woocommerce|elementor)\b/)) {
    return "Yes! Mohsin builds custom WordPress sites using Elementor, WooCommerce customization, and Headless WordPress integrations with Next.js.";
  }
  if (matches(/\b(pric(e|es|ing)|cost|costs|rate|rates|budget|fee|fees|quote|plan|plans)\b/)) {
    return "Project pricing depends on the scope, features, and timeline. Feel free to message Mohsin directly on WhatsApp or book a consultation call for an accurate estimate.";
  }
  if (matches(/\b(contact|whatsapp|hire|email|call|talk|reach)\b/)) {
    return "You can connect with Mohsin directly on WhatsApp or book a call from the header. He usually replies within a few hours.";
  }
  if (matches(/\b(project|projects|portfolio|work|works|repo|repos|case)\b/)) {
    return "Mohsin has built 15+ production projects including Smart Clinic ERP, AI Resume Studio, and NexaCommerce. You can view all of them on the /projects archive page.";
  }
  if (matches(/\b(service|services|offer|offers|what do you do)\b/)) {
    return "Mohsin offers full-stack web apps, Next.js websites, SaaS dashboards, AI tools and chatbots, plus WordPress and e-commerce builds. See the Services section for details.";
  }
  if (matches(/\b(hi|hello|hey|salam|assalam|aoa)\b/)) {
    return "Hello! Ask me about Mohsin's skills, projects, services, or pricing — or message him directly on WhatsApp.";
  }

  return "Thanks for reaching out! Muhammad Mohsin Shahzad is available for Next.js, Full-Stack, and AI web development projects. You can book a call or contact him via WhatsApp.";
}

export default function FloatingWidgets() {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const openAssistant = () => setIsAiOpen(true);
    window.addEventListener("open-portfolio-assistant", openAssistant);
    return () => window.removeEventListener("open-portfolio-assistant", openAssistant);
  }, []);

  useEffect(() => {
    if (!isAiOpen) return;

    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsAiOpen(false);
      requestAnimationFrame(() => toggleRef.current?.focus());
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isAiOpen]);

  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isSending]);

  const closeAssistant = () => {
    setIsAiOpen(false);
    requestAnimationFrame(() => toggleRef.current?.focus());
  };

  const handleSend = async () => {
    const question = input.trim();
    if (!question || isSending) return;

    const userMessage: ChatMessage = { role: "user", text: question };
    const nextMessages: ChatMessage[] = [...messages, userMessage].slice(-MAX_HISTORY);
    setMessages(nextMessages);
    setInput("");
    setIsSending(true);

    let reply: string | null = null;
    let contactRequired = false;

    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextMessages.map(({ role, text }) => ({ role, content: text })),
        }),
      });
      const data = response.ok ? await response.json().catch(() => null) : null;

      if (typeof data?.reply === "string" && data.reply.trim()) {
        reply = data.reply;
        contactRequired = Boolean(data.contactRequired);
      }
    } catch {
      reply = null;
    }

    setMessages((current) => [
      ...current,
      {
        role: "assistant",
        text: reply ?? getBuiltInAnswer(question),
        contactRequired: reply ? contactRequired : false,
      },
    ]);
    setIsSending(false);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {isAiOpen && (
        <div
          id="portfolio-ai-assistant"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-ai-title"
          className="flex h-96 w-[min(22rem,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-home-surface bg-home-bg shadow-2xl shadow-black/40 sm:w-96"
        >
          <div className="flex items-center justify-between border-b border-home-surface bg-home-surface/40 p-4">
            <div className="flex items-center gap-2.5">
              <span className="flex size-8 items-center justify-center rounded-lg border border-home-accent/35 bg-home-accent/10 text-home-accent">
                <Bot size={16} aria-hidden="true" />
              </span>
              <div>
                <h4 id="portfolio-ai-title" className="text-sm font-semibold text-home-text">
                  Mohsin AI Assistant
                </h4>
                <p className="flex items-center gap-1.5 text-[11px] text-home-muted">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Online · answers from the portfolio
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeAssistant}
              aria-label="Close AI assistant"
              className="rounded-lg p-1.5 text-home-muted transition hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div ref={listRef} aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px] leading-relaxed">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === "assistant" ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                    msg.role === "assistant"
                      ? "rounded-tl-sm bg-home-surface text-home-text"
                      : "rounded-tr-sm bg-home-accent text-home-text"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                  {msg.contactRequired && (
                    <Link
                      href="/contact"
                      className="mt-2 inline-flex items-center rounded-lg border border-home-accent/50 px-3 py-1.5 text-xs font-semibold text-home-text transition hover:bg-home-accent/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
                    >
                      Open contact form
                    </Link>
                  )}
                </div>
              </div>
            ))}
            {isSending && (
              <p role="status" className="text-xs text-home-muted">
                Checking the portfolio information…
              </p>
            )}
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              void handleSend();
            }}
            className="flex items-center gap-2 border-t border-home-surface bg-home-surface/30 p-3"
          >
            <label htmlFor="portfolio-ai-input" className="sr-only">
              Ask the AI assistant a question
            </label>
            <input
              ref={inputRef}
              id="portfolio-ai-input"
              type="text"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && (event.nativeEvent.isComposing || event.keyCode === 229)) {
                  event.preventDefault();
                }
              }}
              maxLength={700}
              autoComplete="off"
              placeholder="Ask about projects, skills, pricing…"
              className="min-w-0 flex-1 rounded-xl border border-home-surface bg-home-bg px-3 py-2 text-[13px] text-home-text focus:border-home-accent focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSending || !input.trim()}
              aria-label="Send message"
              className="rounded-xl bg-home-accent p-2.5 text-home-text transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </form>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 border-t border-home-surface px-4 py-2.5 text-xs font-medium text-home-muted transition hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-home-accent"
          >
            <MessageCircle size={14} aria-hidden="true" /> Prefer WhatsApp? Message directly
          </a>
        </div>
      )}

      <div className="flex items-center gap-2.5">
        <a
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          title="Chat on WhatsApp"
          aria-label="Chat on WhatsApp"
          className="inline-flex size-11 items-center justify-center rounded-full border border-emerald-500/40 bg-emerald-500/15 text-emerald-600 shadow-lg shadow-black/25 transition hover:bg-emerald-500/25 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 dark:text-emerald-400"
        >
          <MessageCircle size={18} aria-hidden="true" />
        </a>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => (isAiOpen ? closeAssistant() : setIsAiOpen(true))}
          aria-label={isAiOpen ? "Close AI assistant" : "Open AI assistant"}
          title={isAiOpen ? "Close AI assistant" : "Open AI assistant"}
          aria-controls="portfolio-ai-assistant"
          aria-expanded={isAiOpen}
          className="inline-flex h-11 items-center gap-2 rounded-full bg-home-accent px-4 text-sm font-semibold text-home-text shadow-lg shadow-home-accent/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg"
        >
          {isAiOpen ? <X size={16} aria-hidden="true" /> : <Sparkles size={16} aria-hidden="true" />}
          {isAiOpen ? "Close" : "Open AI assistant"}
        </button>
      </div>
    </div>
  );
}
