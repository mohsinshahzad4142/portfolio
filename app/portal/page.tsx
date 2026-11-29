"use client";
import React, { useState } from "react";
import Link from "next/link";
import Header from "@/components/Header";
import { 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  FolderLock, 
  LifeBuoy, 
  TrendingUp, 
  FileEdit, 
  Repeat, 
  Sparkles, 
  Download, 
  Plus, 
  ArrowUpRight, 
  LogOut,
  AlertCircle
} from "lucide-react";

export default function ClientPortal() {
  const [activeTab, setActiveTab] = useState<"dashboard" | "milestones" | "onboarding" | "changes" | "vault" | "support" | "retainer">("dashboard");

  // State mocks
  const [milestones, setMilestones] = useState([
    { id: 1, title: "Phase 1: Architecture & DB Schema", progress: 100, status: "Approved & Signed Off" },
    { id: 2, title: "Phase 2: Next.js Frontend & Tailwind UI", progress: 85, status: "In Progress" },
    { id: 3, title: "Phase 3: Python FastAPI Backend Integration", progress: 40, status: "In Progress" },
    { id: 4, title: "Phase 4: Deployment & SEO Audit", progress: 0, status: "Pending Approval" }
  ]);

  const [tickets, setTickets] = useState([
    { id: "TICK-101", subject: "Stripe Webhook Configuration", status: "Resolved", date: "2026-09-28" },
    { id: "TICK-102", subject: "Custom Domain DNS Mapping", status: "In Progress", date: "2026-10-01" }
  ]);

  const [newTicketSub, setNewTicketSub] = useState("");
  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSub) return;
    setTickets([{ id: `TICK-10${tickets.length + 1}`, subject: newTicketSub, status: "Open", date: new Date().toISOString().split('T')[0] }, ...tickets]);
    setNewTicketSub("");
  };

  const [changeRequests, setChangeRequests] = useState([
    { id: "CR-01", request: "Add multi-language RTL support", status: "Under Review", cost: "$350" }
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-purple-600 selection:text-white text-xs md:text-sm">
      <Header />

      <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-semibold text-xs">
              <ShieldCheck size={13} /> Secure Client Portal
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Project Management & Deliverables
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Welcome back, Client Workspace. Track real-time milestones, submit change requests, and access your vault.
            </p>
          </div>

          <Link 
            href="/"
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 font-semibold flex items-center gap-2 transition-all w-fit"
          >
            <LogOut size={14} /> Exit Portal
          </Link>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-900">
          <button 
            onClick={() => setActiveTab("dashboard")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "dashboard" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <TrendingUp size={15} /> Dashboard & Uptime
          </button>
          <button 
            onClick={() => setActiveTab("milestones")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "milestones" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <CheckCircle2 size={15} /> Milestones & Sign-off
          </button>
          <button 
            onClick={() => setActiveTab("onboarding")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "onboarding" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <Sparkles size={15} /> Onboarding Wizard
          </button>
          <button 
            onClick={() => setActiveTab("changes")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "changes" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <FileEdit size={15} /> Change Requests
          </button>
          <button 
            onClick={() => setActiveTab("vault")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "vault" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <FolderLock size={15} /> Secure File Vault
          </button>
          <button 
            onClick={() => setActiveTab("support")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "support" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <LifeBuoy size={15} /> Support Tickets ({tickets.length})
          </button>
          <button 
            onClick={() => setActiveTab("retainer")}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${activeTab === "retainer" ? "bg-purple-600 text-white shadow-lg shadow-purple-600/20" : "bg-slate-900 text-slate-400 hover:text-white border border-slate-800"}`}
          >
            <Repeat size={15} /> Retainer Plans
          </button>
        </div>

        {/* Tab 1: Dashboard & Uptime */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-2">
                <div className="text-slate-400 text-xs">System Uptime</div>
                <div className="text-emerald-400 font-black text-2xl">99.98%</div>
                <div className="text-[10px] text-slate-500">All Vercel & FastAPI nodes operational</div>
              </div>
              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-2">
                <div className="text-slate-400 text-xs">Overall Completion</div>
                <div className="text-purple-400 font-black text-2xl">75%</div>
                <div className="text-[10px] text-slate-500">3 of 4 Milestones on track</div>
              </div>
              <div className="p-6 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-2">
                <div className="text-slate-400 text-xs">Active Support Tickets</div>
                <div className="text-blue-400 font-black text-2xl">1 Open</div>
                <div className="text-[10px] text-slate-500">Average response time: &lt; 2 hours</div>
              </div>
            </div>

            <div className="p-8 bg-slate-900/90 border border-slate-800 rounded-3xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="text-purple-400" size={18} /> Active Project Brief
              </h3>
              <p className="text-slate-300 text-xs leading-relaxed">
                Your full-stack SaaS application is currently in Phase 3. All database migrations are complete, and frontend components are being optimized for high-speed core web vitals.
              </p>
            </div>
          </div>
        )}

        {/* Tab 2: Milestones & Sign-off */}
        {activeTab === "milestones" && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="text-purple-400" size={20} /> Milestone Tracking & Deliverables Sign-Off
            </h2>
            <div className="space-y-4">
              {milestones.map((m) => (
                <div key={m.id} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <span className="font-bold text-white text-sm">{m.title}</span>
                    <span className={`px-3 py-1 rounded-xl font-bold text-xs border ${m.progress === 100 ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-purple-500/10 text-purple-400 border-purple-500/30"}`}>
                      {m.status}
                    </span>
                  </div>
                  <div className="w-full bg-slate-900 rounded-full h-2.5 overflow-hidden">
                    <div className="bg-purple-600 h-2.5 rounded-full transition-all duration-500" style={{ width: `${m.progress}%` }} />
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-slate-400 font-mono">
                    <span>Progress: {m.progress}%</span>
                    {m.progress < 100 && (
                      <button className="px-3 py-1 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-lg transition-all">
                        Approve & Sign-Off
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Onboarding Wizard */}
        {activeTab === "onboarding" && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Sparkles className="text-amber-400" size={20} /> Project Onboarding & Kickoff Wizard
            </h2>
            <div className="space-y-4">
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <h4 className="font-bold text-white text-sm">Step 1: Brand Assets & Credentials</h4>
                <p className="text-slate-400 text-xs">Please provide your GitHub repository access, brand guidelines, and color palette.</p>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs">
                  Upload Assets / Credentials
                </button>
              </div>
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl space-y-3">
                <h4 className="font-bold text-white text-sm">Step 2: Architecture Scope Sign-off</h4>
                <p className="text-slate-400 text-xs">Review the finalized Next.js and Python FastAPI technical specification document.</p>
                <span className="inline-block px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 rounded-lg text-xs font-bold">
                  ✓ Completed
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Tab 4: Change Requests */}
        {activeTab === "changes" && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <FileEdit className="text-blue-400" size={20} /> Project Change Requests Workflow
              </h2>
              <button className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs flex items-center gap-1 shadow-lg">
                <Plus size={14} /> New Request
              </button>
            </div>
            <div className="space-y-4">
              {changeRequests.map((cr, idx) => (
                <div key={idx} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex justify-between items-center">
                  <div>
                    <h4 className="font-bold text-white text-sm">{cr.request}</h4>
                    <span className="text-[10px] text-slate-400 font-mono">ID: {cr.id} • Estimated Cost: {cr.cost}</span>
                  </div>
                  <span className="px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-xl text-xs font-bold">
                    {cr.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 5: Secure File Vault */}
        {activeTab === "vault" && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <FolderLock className="text-emerald-400" size={20} /> Secure Client File Vault
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">Architecture_Specification.pdf</h4>
                  <span className="text-[10px] text-slate-400">2.4 MB • Secure PDF</span>
                </div>
                <button className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-200">
                  <Download size={16} />
                </button>
              </div>
              <div className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white text-sm">Brand_Vector_Assets.zip</h4>
                  <span className="text-[10px] text-slate-400">14.8 MB • SVG / AI / PNG</span>
                </div>
                <button className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-200">
                  <Download size={16} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 6: Support Tickets */}
        {activeTab === "support" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LifeBuoy className="text-blue-400" size={18} /> Raise Support Ticket
              </h2>
              <form onSubmit={handleAddTicket} className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[11px] text-slate-300 font-semibold">Subject / Issue</label>
                  <input 
                    type="text" 
                    placeholder="e.g. API Rate Limit inquiry"
                    value={newTicketSub}
                    onChange={(e) => setNewTicketSub(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
                    required
                  />
                </div>
                <button type="submit" className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs shadow-lg">
                  Submit Ticket
                </button>
              </form>
            </div>

            <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <LifeBuoy className="text-blue-400" size={18} /> Ticket History ({tickets.length})
              </h2>
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-white text-sm">{t.subject}</h4>
                      <p className="text-[10px] text-slate-400 font-mono">{t.id} • {t.date}</p>
                    </div>
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border ${t.status === "Resolved" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"}`}>
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab 7: Retainer Plans */}
        {activeTab === "retainer" && (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Repeat className="text-purple-400" size={20} /> Recurring Maintenance & Retainer Plans
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <h4 className="font-bold text-white text-base">Standard Support Retainer</h4>
                <div className="text-purple-400 font-black text-2xl">$299 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <p className="text-slate-400 text-xs">Includes 10 hours of monthly updates, security patches, and priority ticket resolution.</p>
                <button className="w-full py-2.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-xs">
                  Active Plan
                </button>
              </div>
              <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-4">
                <h4 className="font-bold text-white text-base">Dedicated AI & Dev Retainer</h4>
                <div className="text-emerald-400 font-black text-2xl">$799 <span className="text-xs text-slate-400 font-normal">/ month</span></div>
                <p className="text-slate-400 text-xs">Includes 30 hours of full-stack development, LLM prompt optimization, and weekly sprints.</p>
                <button className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 font-bold rounded-xl text-xs">
                  Upgrade Plan
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </main>
  );
}