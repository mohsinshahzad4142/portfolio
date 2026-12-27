"use client";

import { useEffect, useState } from "react";
import { Bot, MessageCircle, Send, Sparkles, X } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/923464301992?text=Hi%20Muhammad%20Mohsin,%20I%20want%20to%20discuss%20a%20project!";

export default function FloatingWidgets() {
  const [isAiOpen, setIsAiOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I am Muhammad Mohsin Shahzad's AI Assistant. Ask me anything about his skills, projects, or services!", isBot: true }
  ]);
  const [input, setInput] = useState("");

  useEffect(() => {
    const openAssistant = () => setIsAiOpen(true);
    window.addEventListener("open-portfolio-assistant", openAssistant);
    return () => window.removeEventListener("open-portfolio-assistant", openAssistant);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");

    setTimeout(() => {
      let botResponse = "Thanks for reaching out! Muhammad Mohsin Shahzad is available for Next.js, Full-Stack, and AI web development projects. You can book a call or contact him via WhatsApp.";

      const lower = userMsg.toLowerCase();

      if (lower.includes("mern") || lower.includes("mongo") || lower.includes("express") || lower.includes("node")) {
        botResponse = "Yes! Mohsin has rich expertise in the MERN stack (MongoDB, Express.js, React, Node.js). He builds custom REST APIs, authentication flows, and dynamic databases.";
      }
      else if (lower.includes("next") || lower.includes("react") || lower.includes("frontend") || lower.includes("tailwind")) {
        botResponse = "Mohsin specializes in modern Next.js (App Router), React, TypeScript, and Tailwind CSS to build ultra-fast, SEO-optimized web applications with strong Core Web Vitals.";
      }
      else if (lower.includes("ai") || lower.includes("bot") || lower.includes("agent") || lower.includes("fastapi") || lower.includes("python")) {
        botResponse = "Mohsin builds AI-powered web apps, autonomous agents, and microservices using Python (FastAPI), OpenAI API, Claude, and custom prompt engines.";
      }
      else if (lower.includes("wordpress") || lower.includes("woocommerce") || lower.includes("elementor")) {
        botResponse = "Yes! Mohsin builds custom WordPress sites using Elementor, WooCommerce customization, and Headless WordPress integrations with Next.js.";
      }
      else if (lower.includes("price") || lower.includes("cost") || lower.includes("rate") || lower.includes("budget") || lower.includes("fee")) {
        botResponse = "Project pricing depends on the scope, features, and timeline. Feel free to message Mohsin directly on WhatsApp or book a consultation call for an accurate estimate.";
      }
      else if (lower.includes("contact") || lower.includes("whatsapp") || lower.includes("hire") || lower.includes("email") || lower.includes("call")) {
        botResponse = "You can connect with Mohsin directly on WhatsApp or book a call from the header. He usually replies within a few hours.";
      }
      else if (lower.includes("project") || lower.includes("portfolio") || lower.includes("work") || lower.includes("repo")) {
        botResponse = "Mohsin has built 15+ production projects including Smart Clinic ERP, AI Resume Studio, and NexaCommerce. You can view all of them on the /projects archive page.";
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 600);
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
                <h4 id="portfolio-ai-title" className="text-sm font-semibold text-home-text">Mohsin AI Assistant</h4>
                <p className="flex items-center gap-1.5 text-[11px] text-home-muted">
                  <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  Online · answers instantly
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsAiOpen(false)}
              aria-label="Close chat"
              className="rounded-lg p-1.5 text-home-muted transition hover:text-home-text focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px] leading-relaxed">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                    msg.isBot ? "rounded-tl-sm bg-home-surface text-home-text" : "rounded-tr-sm bg-home-accent text-home-text"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-2 border-t border-home-surface bg-home-surface/30 p-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229 && handleSend()}
              aria-label="Ask the AI assistant a question"
              placeholder="Ask about Next.js, pricing, AI..."
              className="min-w-0 flex-1 rounded-xl border border-home-surface bg-home-bg px-3 py-2 text-[13px] text-home-text focus:outline-none focus:border-home-accent"
            />
            <button
              type="button"
              onClick={handleSend}
              aria-label="Send message"
              className="rounded-xl bg-home-accent p-2.5 text-home-text transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </div>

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

      <button
        type="button"
        onClick={() => setIsAiOpen(!isAiOpen)}
        aria-label={isAiOpen ? "Close AI assistant" : "Open AI assistant"}
        aria-controls="portfolio-ai-assistant"
        aria-expanded={isAiOpen}
        className="inline-flex h-11 items-center gap-2 rounded-full bg-home-accent px-4 text-sm font-semibold text-home-text shadow-lg shadow-home-accent/25 transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-home-accent focus-visible:ring-offset-2 focus-visible:ring-offset-home-bg"
      >
        <Sparkles size={16} aria-hidden="true" />
        {isAiOpen ? "Close" : "Ask AI"}
      </button>
    </div>
  );
}
