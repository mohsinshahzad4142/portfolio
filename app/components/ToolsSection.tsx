import Link from "next/link";
import { Search, Calculator, ArrowRight } from "lucide-react";

export default function ToolsSection() {
  return (
    <section className="py-16 px-4 max-w-6xl mx-auto border-t border-slate-900">
      <div className="text-center space-y-3 mb-10">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/60 px-3 py-1 rounded-full border border-blue-800/60">
          Free Developer Resources
        </span>
        <h2 className="text-2xl md:text-4xl font-extrabold text-white tracking-tight">
          Free AI SEO Audit & Growth Tools
        </h2>
        <p className="text-xs md:text-sm text-slate-400 max-w-xl mx-auto">
          Try our instant, no-signup-required tools designed to analyze your web app and project revenue growth.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Tool 1 */}
        <Link href="/tools/audit" className="p-6 rounded-3xl bg-slate-900/85 border border-slate-800 hover:border-blue-500/50 transition-all group space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/20 text-blue-400 flex items-center justify-center font-bold">
              <Search size={20} />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
              Free AI SEO Audit Tool
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Analyze technical SEO bottlenecks, speed score, and schema readiness in seconds. No signup required.
            </p>
          </div>
          <div className="text-xs font-bold text-blue-400 flex items-center gap-1">
            <span>Run Free Audit</span> <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>

        {/* Tool 2 */}
        <Link href="/tools/calculator" className="p-6 rounded-3xl bg-slate-900/85 border border-slate-800 hover:border-emerald-500/50 transition-all group space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold">
              <Calculator size={20} />
            </div>
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
              Website & AI ROI Calculator
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Estimate the monthly revenue boost and business growth impact of upgrading to a high-speed Next.js app.
            </p>
          </div>
          <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
            <span>Calculate ROI</span> <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </div>
        </Link>
      </div>
    </section>
  );
}
