"use client";

import { useState, type FormEvent } from "react";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Mail, Phone, MessageSquare, Download, MapPin, Send, ExternalLink, QrCode, Copy } from "lucide-react";

const freelanceProfiles = [
  { name: "Upwork Profile", url: "https://www.upwork.com/freelancers/~0171c1dda123ee65e4" },
  { name: "PeoplePerHour", url: "https://www.peopleperhour.com/freelancer/design/muhammad_mohsin-shahzad-full-stack-developer-next-js-react-zyyvjzqy" },
  { name: "Fiverr Profile", url: "https://www.fiverr.com/s/9d2vwoA" },
  { name: "Guru Profile", url: "https://www.guru.com/freelancers/mohsin-given-12" },
  { name: "Freelancer Profile", url: "https://www.freelancer.com/u/muhammadmohsins0" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/" },
  { name: "TrueLancer", url: "https://www.truelancer.com/freelancer/tlusercd39b62" },
  { name: "WorkChest", url: "https://workchest.com/freelancer/Mohsin4142" },
  { name: "Facebook", url: "https://www.facebook.com/share/18wDirSgXa/" },
  { name: "Instagram", url: "https://www.instagram.com/msn7_86/" },
  { name: "GitHub", url: "https://github.com/mohsinshahzad4142" },
  { name: "Direct Portfolio", url: "https://mohsinshahzad.vercel.app" }
];

export default function ContactPage() {
  const [status, setStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });
  const [loading, setLoading] = useState(false);
  const [emailCopyStatus, setEmailCopyStatus] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("mohsinshahzad4142@gmail.com");
      setEmailCopyStatus("Email address copied");
    } catch {
      setEmailCopyStatus("Could not access the clipboard");
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: "" });

    const form = event.currentTarget;
    const values = new FormData(form);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          email: values.get("email"),
          message: values.get("message"),
          honeypot: values.get("website"),
        }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setStatus({ type: "error", message: data.error || "Unable to send your message. Please try again." });
        return;
      }

      setStatus({ type: "success", message: data.message || "Your message has been received." });
      form.reset();
    } catch {
      setStatus({ type: "error", message: "Network error. Please check your connection and try again." });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Hire a Remote Web Developer", url: "https://mohsinshahzad.vercel.app/contact" },
      ]} />
      <Link href="/" className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors">
        <ArrowLeft size={14} /> Back to Home
      </Link>

      <div className="space-y-3 text-center md:text-left">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Get In Touch
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">Hire a Remote Web Developer for Your Project</h1>
        <p className="text-xs md:text-sm text-slate-400 max-w-2xl">
          Connect directly via WhatsApp, send a direct message, or explore all professional freelance profiles and digital business card details.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* DIGITAL BUSINESS CARD COLUMN */}
        <div className="lg:col-span-1 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-800/60">
                Digital Card
              </span>
              <span className="text-[10px] text-slate-400">Verified Pro</span>
            </div>

            {/* Profile Picture / Public Image (.png) */}
            <div className="flex flex-col items-center text-center space-y-3 pt-2">
              <div className="relative w-24 h-24 rounded-2xl overflow-hidden border-2 border-blue-500/50 shadow-xl shadow-blue-600/30 bg-slate-900 flex items-center justify-center">
                <Image src="/mohsin2.webp" alt="Muhammad Mohsin Shahzad" width={96} height={96} sizes="96px" className="w-full h-full object-cover" />
              </div>

              <div className="space-y-1">
                <h2 className="text-base font-extrabold text-white">Muhammad Mohsin Shahzad</h2>
                <p className="text-[11px] text-blue-400 font-semibold">Next.js Full Stack & AI Developer</p>
                <p className="text-[10px] text-slate-400 flex items-center justify-center gap-1 pt-1">
                  <MapPin size={11} /> Pakistan | Worldwide
                </p>
              </div>
            </div>

            {/* QR Code Section */}
            <div className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="w-24 h-24 bg-white p-2 rounded-xl flex items-center justify-center">
                <img
                  src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https%3A%2F%2Fmohsinshahzad.vercel.app%2Fcard"
                  alt="QR code to open Muhammad Mohsin Shahzad's contact card"
                  width={150}
                  height={150}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[10px] text-slate-400 flex items-center gap-1 font-medium">
                <QrCode size={12} className="text-blue-400" /> Scan to Open Card
              </span>
            </div>

            {/* Contact Details */}
            <div className="space-y-2 text-xs text-slate-300 pt-2 border-t border-slate-800">
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <Mail size={14} className="text-blue-400 shrink-0" aria-hidden="true" />
                <span className="min-w-0 flex-1 truncate">mohsinshahzad4142@gmail.com</span>
                <button
                  type="button"
                  onClick={() => void copyEmail()}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-700 px-2 py-1.5 text-[11px] font-semibold text-slate-300 transition hover:border-blue-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  aria-label="Copy email address"
                >
                  <Copy size={12} aria-hidden="true" /> Copy
                </button>
              </div>
              {emailCopyStatus && <p className="text-xs text-emerald-400" role="status" aria-live="polite">{emailCopyStatus}</p>}
              <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-950 border border-slate-800/80">
                <Phone size={14} className="text-emerald-400 shrink-0" />
                <span>+92 346 4301992</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-4">
            <a
              href="https://wa.me/923464301992?text=Hi%20Muhammad%20Mohsin,%20I%20want%20to%20discuss%20a%20project!"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md shadow-emerald-600/20"
            >
              <MessageSquare size={14} /> WhatsApp Direct Chat
            </a>
            <a
              href="/resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all border border-slate-700"
            >
              <Download size={14} /> Download CV / Resume
            </a>
          </div>
        </div>

        {/* DIRECT MESSAGE FORM & FREELANCE PROFILES */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Direct Message Form */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white">Send a Direct Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label htmlFor="contact-website">Leave this field empty</label>
                <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-semibold text-slate-300">Your Name</label>
                  <input id="contact-name" type="text" name="name" required maxLength={100} autoComplete="name" placeholder="John Doe" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500" />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-semibold text-slate-300">Your Email</label>
                  <input id="contact-email" type="email" name="email" required maxLength={254} autoComplete="email" placeholder="john@example.com" className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500" />
                </div>
              </div>
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="text-xs font-semibold text-slate-300">Project Details / Message</label>
                <textarea id="contact-message" name="message" rows={4} required maxLength={2000} placeholder="Describe your project or requirement..." className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 resize-none"></textarea>
              </div>
              {status.message && (
                <p role="status" aria-live="polite" className={`rounded-xl p-3 text-sm ${status.type === "success" ? "bg-emerald-950 text-emerald-200" : "bg-red-950 text-red-200"}`}>
                  {status.message}
                </p>
              )}
              <button type="submit" disabled={loading} className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-2 transition-all shadow-lg shadow-blue-600/20 disabled:cursor-not-allowed disabled:opacity-60">
                <Send size={14} /> {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          {/* Freelance & Social Profiles */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
            <h2 className="text-lg font-bold text-white">Professional & Freelance Profiles</h2>
            <p className="text-xs text-slate-400">Explore all verified profiles across global freelance networks and developer communities.</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {freelanceProfiles.map((item, idx) => (
                <a
                  key={idx}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 hover:bg-slate-800/50 transition-all flex items-center justify-between text-xs font-semibold text-slate-300 hover:text-white group"
                >
                  <span className="truncate">{item.name}</span>
                  <ExternalLink size={13} className="text-slate-500 group-hover:text-blue-400 shrink-0" />
                </a>
              ))}
            </div>
          </div>

        </div>

      </div>
    </main>
  );
}
