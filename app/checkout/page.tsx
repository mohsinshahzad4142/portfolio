"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { CreditCard, Wallet, Globe, Building2, CheckCircle2, ShieldCheck, ArrowRight, LogOut } from "lucide-react";

export default function CheckoutPage() {
  const [currency, setCurrency] = useState<"USD" | "EUR" | "GBP" | "PKR">("USD");
  const [payMethod, setPayMethod] = useState<"global" | "local">("global");
  const [selectedGateway, setSelectedGateway] = useState<string>("stripe");

  const prices = {
    USD: { amount: "1,250", symbol: "$" },
    EUR: { amount: "1,150", symbol: "€" },
    GBP: { amount: "980", symbol: "£" },
    PKR: { amount: "350,000", symbol: "₨" }
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white text-xs md:text-sm">
      <Navbar />

      <div className="pt-28 pb-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 font-semibold text-xs">
              <ShieldCheck size={13} /> Secure Checkout Gateway
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Complete Your Project Payment
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Choose your preferred global or local payment method with instant receipt verification.
            </p>
          </div>
          <Link href="/" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 font-semibold flex items-center gap-2 transition-all w-fit">
            <LogOut size={14} /> Back to Website
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left / Checkout Form */}
          <div className="lg:col-span-2 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            
            {/* Currency Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <Globe size={14} className="text-blue-400" /> Select Currency
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(["USD", "EUR", "GBP", "PKR"] as const).map((curr) => (
                  <button 
                    key={curr}
                    onClick={() => setCurrency(curr)}
                    className={`py-2 rounded-xl font-bold text-xs border transition-all ${currency === curr ? "bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/20" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`}
                  >
                    {curr} ({prices[curr].symbol})
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Category Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300">Payment Region / Type</label>
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => { setPayMethod("global"); setSelectedGateway("stripe"); }}
                  className={`p-3 rounded-2xl border text-left font-bold text-xs transition-all ${payMethod === "global" ? "bg-slate-950 border-blue-500 text-white" : "bg-slate-950/50 border-slate-800 text-slate-400"}`}
                >
                  🌐 International Payments
                  <div className="text-[10px] text-slate-400 font-normal mt-0.5">Stripe, PayPal, Wise, Cards</div>
                </button>
                <button 
                  onClick={() => { setPayMethod("local"); setSelectedGateway("raast"); }}
                  className={`p-3 rounded-2xl border text-left font-bold text-xs transition-all ${payMethod === "local" ? "bg-slate-950 border-emerald-500 text-white" : "bg-slate-950/50 border-slate-800 text-slate-400"}`}
                >
                  🇵🇰 Pakistan Local Support
                  <div className="text-[10px] text-slate-400 font-normal mt-0.5">Bank Transfer, Raast, JazzCash</div>
                </button>
              </div>
            </div>

            {/* Specific Gateway Options */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300">Select Gateway</label>
              {payMethod === "global" ? (
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "stripe", name: "Stripe / Credit Card", icon: <CreditCard size={16} /> },
                    { id: "paypal", name: "PayPal", icon: <Wallet size={16} /> },
                    { id: "wise", name: "Wise Transfer", icon: <Globe size={16} /> }
                  ].map((g) => (
                    <button 
                      key={g.id}
                      onClick={() => setSelectedGateway(g.id)}
                      className={`p-3 rounded-xl border flex flex-col items-center justify-center gap-2 text-center text-xs font-bold transition-all ${selectedGateway === g.id ? "bg-blue-600/10 border-blue-500 text-blue-400" : "bg-slate-950 border-slate-800 text-slate-400"}`}
                    >
                      {g.icon} {g.name}
                    </button>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "raast", name: "Raast Instant" },
                    { id: "bank", name: "Bank Transfer" },
                    { id: "jazzcash", name: "JazzCash" },
                    { id: "easypaisa", name: "Easypaisa" }
                  ].map((g) => (
                    <button 
                      key={g.id}
                      onClick={() => setSelectedGateway(g.id)}
                      className={`p-3 rounded-xl border text-center text-xs font-bold transition-all ${selectedGateway === g.id ? "bg-emerald-600/10 border-emerald-500 text-emerald-400" : "bg-slate-950 border-slate-800 text-slate-400"}`}
                    >
                      {g.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-sm shadow-xl flex items-center justify-center gap-2 transition-all">
              Proceed to Secure Payment <ArrowRight size={16} />
            </button>
          </div>

          {/* Right / Order Summary */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 h-fit">
            <h3 className="font-bold text-white text-base border-b border-slate-800 pb-4">Order Summary</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Service Package:</span>
                <span className="font-bold text-white">Full-Stack Web App</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Estimated Timeline:</span>
                <span className="font-bold text-white">2 Weeks</span>
              </div>
              <div className="flex justify-between text-slate-300 border-t border-slate-800 pt-3">
                <span>Total Amount:</span>
                <span className="font-black text-emerald-400 text-base">{prices[currency].symbol} {prices[currency].amount}</span>
              </div>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 space-y-2 text-[11px] text-slate-400">
              <div className="font-bold text-slate-200 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-400" /> Buyer Protection Guarantee
              </div>
              <p>Milestone-based escrow protection ensures 100% satisfaction or secure refund.</p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}