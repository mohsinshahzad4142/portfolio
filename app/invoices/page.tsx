"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { FileText, Download, CheckCircle2, Clock, ShieldCheck, LogOut } from "lucide-react";

export default function InvoicesPage() {
  const [invoices, setInvoices] = useState([
    { id: "INV-2026-001", client: "TechCorp IO", amount: "$3,500", date: "2026-09-15", status: "Paid" },
    { id: "INV-2026-002", client: "HealthFlow LLC", amount: "$2,800", date: "2026-09-28", status: "Pending" }
  ]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white text-xs md:text-sm">
      <Navbar />

      <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-semibold text-xs">
              <ShieldCheck size={13} /> Professional Invoicing System
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Invoices & PDF Receipts
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              View itemized project billings and download verifiable PDF payment receipts instantly.
            </p>
          </div>
          <Link href="/" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 font-semibold flex items-center gap-2 transition-all w-fit">
            <LogOut size={14} /> Back to Website
          </Link>
        </div>

        {/* Invoices List */}
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <FileText className="text-blue-400" size={20} /> Generated Invoices ({invoices.length})
          </h2>
          <div className="space-y-4">
            {invoices.map((inv) => (
              <div key={inv.id} className="p-5 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-white text-sm">{inv.id}</span>
                    <span className="text-slate-400 text-xs">({inv.client})</span>
                  </div>
                  <p className="text-emerald-400 font-black text-base">{inv.amount}</p>
                  <span className="text-[10px] text-slate-500 font-mono">Issued on {inv.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`px-3 py-1 rounded-xl font-bold text-xs border ${inv.status === "Paid" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-amber-500/10 text-amber-400 border-amber-500/30"}`}>
                    {inv.status}
                  </span>
                  <button 
                    onClick={() => alert(`Downloading PDF receipt for ${inv.id}`)}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-lg"
                  >
                    <Download size={14} /> Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}