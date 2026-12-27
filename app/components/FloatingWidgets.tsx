"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Bot, X, Send } from "lucide-react";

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
        botResponse = "Mohsin specializes in modern Next.js (App Router), React, TypeScript, and Tailwind CSS to build ultra-fast, SEO-optimized web applications with 90+ Core Web Vitals.";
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
        botResponse = "You can connect with Mohsin directly via the WhatsApp button on the bottom right, or click 'Book a Call' on the homepage!";
      }
      else if (lower.includes("project") || lower.includes("portfolio") || lower.includes("work") || lower.includes("repo")) {
        botResponse = "Mohsin has built 15+ production projects including Smart Clinic ERP, AI Resume Studio, and NexaCommerce. You can view all of them on the /projects archive page!";
      }

      setMessages(prev => [...prev, { text: botResponse, isBot: true }]);
    }, 600);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      
      {/* AI ASSISTANT CHAT WINDOW */}
      {isAiOpen && (
        <div id="portfolio-ai-assistant" role="dialog" aria-modal="false" aria-labelledby="portfolio-ai-title" className="w-80 md:w-96 bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col h-96 animate-in slide-in-from-bottom-5 duration-200">
          <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h4 id="portfolio-ai-title" className="text-xs font-bold text-white">Mohsin AI Assistant</h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span> Online
                </p>
              </div>
            </div>
            <button type="button" onClick={() => setIsAiOpen(false)} aria-label="Close chat" className="text-slate-400 hover:text-white p-1">
              <X size={18} />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.isBot ? "bg-slate-800 text-slate-200" : "bg-blue-600 text-white font-medium"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.nativeEvent.isComposing && e.keyCode !== 229 && handleSend()}
              aria-label="Ask the AI assistant a question"
              placeholder="Ask about MERN, Next.js, pricing, AI..."
              className="flex-1 bg-slate-900 border border-slate-800 text-white rounded-xl px-3 py-2 text-xs focus:outline-none focus:border-blue-500"
            />
            <button type="button" onClick={handleSend} aria-label="Send message" className="p-2 rounded-xl bg-blue-600 text-white hover:bg-blue-500 transition-colors">
              <Send size={14} />
            </button>
          </div>
        </div>
      )}

      {/* FLOATING ACTION BUTTONS */}
      <div className="flex items-center gap-3">
        {/* WHATSAPP POPUP BUTTON */}
        <a
          href="https://wa.me/923464301992?text=Hi%20Muhammad%20Mohsin,%20I%20want%20to%20discuss%20a%20project!"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3.5 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/30 transition-all hover:scale-105 flex items-center justify-center"
          title="Chat on WhatsApp"
        >
          <MessageSquare size={20} />
        </a>

        {/* AI ASSISTANT BUTTON */}
        <button
          onClick={() => setIsAiOpen(!isAiOpen)}
          aria-label={isAiOpen ? "Close AI Assistant" : "Open AI Assistant"}
          aria-controls="portfolio-ai-assistant"
          aria-expanded={isAiOpen}
          className="p-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30 transition-all hover:scale-105 flex items-center justify-center"
          title="Open AI Assistant"
        >
          <Bot size={20} />
        </button>
      </div>

    </div>
  );
}
