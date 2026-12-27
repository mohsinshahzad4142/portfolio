"use client";

import { useState } from "react";
import { portfolioData } from "../../data";

export default function Contact() {
  const { personal } = portfolioData;
  // Ã°Å¸â€ºÂ¡Ã¯Â¸Â Honeypot Ã˜Â§Ã˜Â³Ã™Â¹Ã›Å’Ã™Â¹
  const [formData, setFormData] = useState({ name: "", email: "", message: "", honeypot: "" });
  const [status, setStatus] = useState<{ type: "success" | "error" | null; msg: string }>({ type: null, msg: "" });
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const email = "mohsinshahzad4142@gmail.com";

  const copyEmailToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus({ type: "error", msg: "Clipboard access is unavailable. Please copy the email address manually." });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot spam protection
    if (formData.honeypot) {
      setStatus({ type: "success", msg: "Message sent successfully!" });
      return;
    }

    setLoading(true);
    setStatus({ type: null, msg: "" });

    try {
      // Submit through the secure server-side API
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setStatus({
          type: "error",
          msg: data.error || "Unable to send your message. Please try again.",
        });
        return;
      }

      setStatus({
        type: "success",
        msg: data.message || "Message sent successfully! Thank you for reaching out.",
      });

      setFormData({ name: "", email: "", message: "", honeypot: "" });
    } catch {
  
      setStatus({
        type: "error",
        msg: "Network error. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <section id="contact" className="py-20 px-4 max-w-5xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
        <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
        <p className="text-gray-500 dark:text-gray-400 mt-4 max-w-lg mx-auto">
          Have a project in mind, want to collaborate, or prefer hiring via your favorite platform? Let&apos;s connect!
        </p>

        {/* Book a Discovery Call Button */}
        <div className="mt-8">
          <a
            href="/book-call"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white font-semibold px-8 py-3.5 rounded-xl shadow-lg hover:shadow-blue-500/25 transition-all transform hover:-translate-y-0.5"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Book a Discovery Call
          </a>
        </div>
      </div>

      {/* Smart Contact Options Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
        
        {/* 1. Direct Email Copy */}
        <button
          type="button"
          onClick={copyEmailToClipboard}
          aria-label={`Copy ${email} to clipboard`}
          className="w-full text-left p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-blue-500 transition-all cursor-pointer group flex items-center justify-between"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center font-bold">Ã¢Å“â€°Ã¯Â¸Â</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white">Email</h4>
              <p className="text-xs text-gray-500 truncate max-w-[140px]">{email}</p>
            </div>
          </div>
          <span className="text-xs bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-1 rounded-lg">
            {copied ? 'Copied!' : 'Copy'}
          </span>
        </button>

        {/* 2. Upwork */}
        <a
          href="https://www.upwork.com/freelancers/~0171c1dda123ee65e4"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-emerald-500 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-sm">Up</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-emerald-500">Upwork</h4>
              <p className="text-xs text-gray-500">Top-Rated Freelancer</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 group-hover:translate-x-1 transition-transform">Ã¢â€ â€™</span>
        </a>

        {/* 3. Fiverr */}
        <a
          href="https://www.fiverr.com/s/9d2vwoA"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-emerald-500 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center font-bold text-sm">Fi</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-emerald-500">Fiverr</h4>
              <p className="text-xs text-gray-500">Gigs & Services</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 group-hover:translate-x-1 transition-transform">Ã¢â€ â€™</span>
        </a>

        {/* 4. PeoplePerHour */}
        <a
          href="https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-orange-500 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-orange-500/10 text-orange-500 flex items-center justify-center font-bold text-sm">PPH</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-orange-500">PeoplePerHour</h4>
              <p className="text-xs text-gray-500">Direct Offers</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 group-hover:translate-x-1 transition-transform">Ã¢â€ â€™</span>
        </a>

        {/* 5. LinkedIn */}
        <a
          href="https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-sky-500 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center font-bold text-sm">in</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white group-hover:text-sky-500">LinkedIn</h4>
              <p className="text-xs text-gray-500">Professional Network</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 group-hover:translate-x-1 transition-transform">Ã¢â€ â€™</span>
        </a>

        {/* 6. GitHub */}
        <a
          href="https://github.com/mohsinshahzad4142"
          target="_blank"
          rel="noopener noreferrer"
          className="p-4 rounded-2xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900/50 hover:border-gray-400 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-800 dark:text-gray-200 flex items-center justify-center font-bold text-sm">Gh</div>
            <div>
              <h4 className="font-semibold text-sm text-gray-900 dark:text-white">GitHub</h4>
              <p className="text-xs text-gray-500">Source Repositories</p>
            </div>
          </div>
          <span className="text-xs text-gray-400 group-hover:translate-x-1 transition-transform">Ã¢â€ â€™</span>
        </a>

      </div>

      {/* Direct Message Form */}
      <div className="p-8 border border-gray-200 dark:border-gray-800 rounded-3xl bg-gray-50 dark:bg-gray-900/50 shadow-sm">
        <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">Or Send a Direct Message</h3>
        <form onSubmit={handleSubmit} className="space-y-6 text-left">
          
          {/* Ã°Å¸â€ºÂ¡Ã¯Â¸Â Honeypot Field (Anti-Spam) - Visually Hidden */}
<div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="honeypot">Leave this field empty</label>
            <input
              type="text"
              id="honeypot"
              name="honeypot"
              value={formData.honeypot}
              onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
<label htmlFor="contact-name" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                maxLength={100}
                autoComplete="name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Your Name"
              />
            </div>
            <div>
<label htmlFor="contact-email" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                maxLength={254}
                autoComplete="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="your.email@example.com"
              />
            </div>
          </div>

          <div>
<label htmlFor="contact-message" className="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Message</label>
            <textarea
              id="contact-message"
              rows={4}
              required
              maxLength={2000}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-600"
              placeholder="How can I help you?"
            ></textarea>
          </div>

      {status.msg && (
            <div role="status" aria-live="polite" className={`p-4 rounded-xl text-sm ${status.type === "success" ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"}`}>
              {status.msg}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-blue-500/30 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>

      <footer className="mt-20 pt-8 border-t border-gray-200 dark:border-gray-800 text-center text-sm text-gray-400">
        <p>Ã‚Â© {new Date().getFullYear()} {personal.name}. All rights reserved.</p>
      </footer>
    </section>
  );
}
