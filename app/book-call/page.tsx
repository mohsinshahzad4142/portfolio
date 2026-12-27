import { Calendar, Video, Mail, MessageSquare, Clock, Globe } from "lucide-react";
import { createSeoMetadata } from "@/lib/seoMetadata";
import BreadcrumbJsonLd from "@/app/components/BreadcrumbJsonLd";

export const metadata = createSeoMetadata({
  title: "Book a 1-on-1 Strategy Call | Muhammad Mohsin Shahzad",
  description: "Schedule a 30-minute technical architecture, Next.js, and AI automation discovery call via Google Meet.",
  path: "/book-call",
  index: false,
});

export default function BookCallPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 pt-28 pb-20 px-4 max-w-5xl mx-auto space-y-12">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://mohsinshahzad.vercel.app/" },
        { name: "Book a Discovery Call", url: "https://mohsinshahzad.vercel.app/book-call" },
      ]} />
      {/* Header */}
      <div className="text-center space-y-3">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Direct Consultation
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white">
          Book Your 30-Min Discovery Call
        </h1>
        <p className="text-slate-400 text-xs md:text-sm max-w-lg mx-auto">
          Discuss technical architecture, project scope, estimate timelines, and explore AI integrations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Meeting Highlights & Instant Options */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Video size={18} className="text-blue-400" /> What to Expect
            </h2>
            <ul className="space-y-3 text-xs text-slate-300">
              <li className="flex items-start gap-2">
                <Clock size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <span><strong>30-Minute Google Meet Call:</strong> Dedicated technical & strategic deep dive.</span>
              </li>
              <li className="flex items-start gap-2">
                <Globe size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <span><strong>Architecture Review:</strong> Tech stack evaluation (Next.js, Firebase, AI integrations).</span>
              </li>
            </ul>
          </div>

          <div className="bg-slate-900/80 border border-slate-800 p-6 rounded-3xl space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Alternative Contact Methods</h3>
            <div className="space-y-3">
              <a 
                href="mailto:mohsinshahzad4142@gmail.com" 
                className="w-full p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 text-slate-200 text-xs font-semibold flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <Mail size={16} className="text-blue-400" /> Direct Email
                </span>
                <span className="text-[10px] text-slate-500">Fast Reply</span>
              </a>

              <a 
                href="https://wa.me/923464301992" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full p-3.5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-emerald-500/50 text-slate-200 text-xs font-semibold flex items-center justify-between transition-all"
              >
                <span className="flex items-center gap-2">
                  <MessageSquare size={16} className="text-emerald-400" /> WhatsApp Chat
                </span>
                <span className="text-[10px] text-slate-500">Instant</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right: Embedded Calendar / Google Meet Widget */}
        <div className="lg:col-span-7 bg-slate-900/80 border border-slate-800 p-6 md:p-8 rounded-3xl space-y-6 flex flex-col justify-center items-center text-center min-h-[420px]">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center">
            <Calendar size={24} />
          </div>
          <div className="space-y-2 max-w-sm">
            <h2 className="text-lg font-bold text-white">Automated Calendar Booking</h2>
            <p className="text-xs text-slate-400">
              Embed Cal.com / Calendly widget here or connect Google Calendar appointment scheduling link directly.
            </p>
          </div>
          <a
            href="https://cal.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/20"
          >
            Select Date & Time (Google Meet)
          </a>
        </div>
      </div>
    </main>
  );
}

