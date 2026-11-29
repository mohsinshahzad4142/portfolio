"use client";
import React, { useState } from "react";
import Header from "@/components/Header";
import { MessageSquare, Send, Bot, User, Sparkles, ShieldCheck } from "lucide-react";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! I am Mohsin's AI Assistant. How can I help you with your web development, SaaS, or design project today?" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput("");
    setMessages(prev => [...prev, { sender: "user", text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg })
      });
      const data = await res.json();
      setMessages(prev => [...prev, { sender: "bot", text: data.reply || data.message || "Thank you for your message! Mohsin will get back to you soon." }]);
    } catch {
      setMessages(prev => [...prev, { sender: "bot", text: "Thanks for reaching out! Your message has been routed to Mohsin's inbox." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <Header />
      <div className="flex-1 max-w-4xl w-full mx-auto px-4 pt-28 pb-12 flex flex-col">
        <div className="mb-6 space-y-2">
          <div className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold text-xs">
            <Sparkles size={14} /> Real-Time Client Messaging & AI Assistant
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Direct Live Chat</h1>
          <p className="text-slate-400 text-xs">Chat instantly with Mohsin&apos;s AI assistant or send direct project inquiries.</p>
        </div>

        {/* Chat Box */}
        <div className="flex-1 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between min-h-[450px] shadow-xl">
          <div className="space-y-4 overflow-y-auto pr-2 max-h-[50vh]">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex items-start gap-3 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs ${msg.sender === "user" ? "bg-blue-600 text-white" : "bg-slate-800 text-blue-400 border border-slate-700"}`}>
                  {msg.sender === "user" ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className={`max-w-[75%]} p-3.5 rounded-2xl text-xs leading-relaxed ${msg.sender === "user" ? "bg-blue-600 text-white rounded-tr-none" : "bg-slate-800/80 border border-slate-700/60 text-slate-200 rounded-tl-none"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex items-center gap-3 text-slate-400 text-xs italic">
                <Bot size={14} className="animate-spin text-blue-400" /> AI is typing...
              </div>
            )}
          </div>

          <form onSubmit={handleSend} className="mt-4 pt-4 border-t border-slate-800 flex gap-2">
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Type your message or project requirements..."
              className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="px-5 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-xs flex items-center gap-2 transition-all shadow-md">
              <Send size={14} /> Send
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}