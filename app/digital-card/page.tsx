"use client";

import Link from "next/link";
import Image from "next/image";
import { Mail, Globe, ExternalLink, Download, ArrowLeft, Sparkles, Share2 } from "lucide-react";

export default function DigitalCard() {
  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "Mohsin Shahzad - Digital Business Card",
        text: "Full-Stack Web Developer & Graphic Designer",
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
        
        {/* Back to Home & Share Buttons */}
        <div className="flex justify-between items-center">
          <Link href="/" className="text-slate-400 hover:text-white text-xs font-bold flex items-center gap-1 transition-colors">
            <ArrowLeft size={14} /> Back to Portfolio
          </Link>
          <button onClick={handleShare} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors" title="Share Card">
            <Share2 size={16} />
          </button>
        </div>

        {/* Profile Header with Picture */}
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

        {/* Quick Action Buttons */}
        <div className="space-y-3">
          <Link 
            href="/#contact" 
            className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all text-xs"
          >
            <Mail size={16} /> Send Direct Message
          </Link>
          <Link 
            href="/" 
            className="w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all text-xs"
          >
            <Globe size={16} className="text-blue-400" /> Visit Portfolio Website <ExternalLink size={12} />
          </Link>
          <a 
            href="/resume.pdf" 
            download 
            className="w-full py-3.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all text-xs"
          >
            <Download size={16} className="text-emerald-400" /> Download Resume / CV
          </a>
        </div>

        {/* Social Links Grid */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <a 
            href="https://github.com/mohsinshahzad4142" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-bold"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
            </svg> GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/muhammad-mohsin-shahzad-273bb01bb/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="p-3 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-center gap-2 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-bold"
          >
            <svg className="w-4 h-4 fill-blue-400" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg> LinkedIn
          </a>
        </div>

        {/* Footer */}
        <div className="text-center pt-2 border-t border-slate-800 text-[10px] text-slate-500">
          © 2026 Mohsin Shahzad • Digital Business Card
        </div>

      </div>
    </main>
  );
}
