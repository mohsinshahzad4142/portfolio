"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Globe, ExternalLink, Download, ArrowLeft, Sparkles, Share2, QrCode } from "lucide-react";

export default function CardPage() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Mohsin Shahzad - Digital Business Card",
        text: "Full Stack & AI Developer",
        url: window.location.href,
      }).catch(() => undefined);
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("🔗 Link copied to clipboard!");
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4 selection:bg-blue-600 selection:text-white">
      <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl relative space-y-6">
        
        {/* Navigation & Share */}
        <div className="flex justify-between items-center">
          <Link href="/" className="text-slate-400 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors">
            <ArrowLeft size={14} /> Home Hub
          </Link>
          <button onClick={handleShare} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors" title="Share Card">
            <Share2 size={16} />
          </button>
        </div>

        {/* Profile Avatar & Info */}
        <div className="text-center space-y-3">
          <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 p-1 shadow-lg overflow-hidden">
            <Image src="/mohsin2.webp" alt="Mohsin Shahzad" width={96} height={96} sizes="96px" className="w-full h-full object-cover rounded-full bg-slate-950" />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-extrabold text-white flex items-center justify-center gap-1.5">
              Mohsin Shahzad <Sparkles size={14} className="text-blue-400" />
            </h1>
            <p className="text-blue-400 font-bold text-xs">Full-Stack Web Developer & Graphic Designer</p>
            <p className="text-slate-400 text-xs px-4 leading-relaxed">
              Building High-Performance SaaS & Digital Brand Identities.
            </p>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center gap-4">
          <div className="w-16 h-16 bg-white rounded-xl p-1 flex items-center justify-center shrink-0">
            {/* Built-in responsive QR representation or image */}
            <img
              src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=https://mohsinshahzad.vercel.app/card"
              alt="QR code to open Muhammad Mohsin Shahzad's digital business card"
              width={150}
              height={150}
              loading="lazy"
              decoding="async"
              className="w-full h-full rounded-lg"
            />
          </div>
          <div className="space-y-1 text-xs">
            <h2 className="font-bold text-white flex items-center gap-1"><QrCode size={14} className="text-blue-400" aria-hidden="true" /> Scan Digital Card</h2>
            <p className="text-slate-400">Scan this QR code with any smartphone camera to save contact details instantly.</p>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link href="/#contact" className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all text-xs">
            <Mail size={16} /> Direct Message
          </Link>
          <a href="/resume.pdf" download className="w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all text-xs">
            <Download size={16} className="text-emerald-400" /> Download CV (PDF)
          </a>
        </div>

        {/* Social Platforms Links */}
        <div className="grid grid-cols-2 gap-3 pt-2 text-xs">
          <a href="https://github.com/mohsinshahzad4142" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-300 hover:text-white transition-all font-bold">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/" target="_blank" rel="noopener noreferrer" className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-300 hover:text-white transition-all font-bold">
            LinkedIn
          </a>
        </div>

        <div className="text-center pt-2 border-t border-slate-800 text-[10px] text-slate-500">
          © 2026 Mohsin Shahzad • Official Digital Business Card
        </div>
      </div>
    </main>
  );
}
