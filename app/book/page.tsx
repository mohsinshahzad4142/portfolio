"use client";
import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { Calendar, Clock, Globe, ShieldCheck, CheckCircle2, LogOut } from "lucide-react";

export default function BookConsultationPage() {
  const [selectedDate, setSelectedDate] = useState("2026-10-05");
  const [selectedSlot, setSelectedSlot] = useState("03:00 PM");
  const [timezone, setTimezone] = useState("PKT (GMT+5)");
  const [booked, setBooked] = useState(false);

  const slots = ["10:00 AM", "12:00 PM", "03:00 PM", "05:00 PM", "08:00 PM"];

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 selection:bg-blue-600 selection:text-white text-xs md:text-sm">
      <Navbar />

      <div className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-900 pb-6">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 font-semibold text-xs">
              <ShieldCheck size={13} /> Smart Consultation Booking
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Schedule a Strategy Session
            </h1>
            <p className="text-slate-400 text-xs sm:text-sm">
              Book a 1-on-1 discovery call with automatic time-zone synchronization.
            </p>
          </div>
          <Link href="/" className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-300 font-semibold flex items-center gap-2 transition-all w-fit">
            <LogOut size={14} /> Back to Website
          </Link>
        </div>

        {booked ? (
          <div className="bg-slate-900/90 border border-emerald-500/40 rounded-3xl p-8 text-center space-y-4 shadow-2xl">
            <CheckCircle2 className="mx-auto text-emerald-400" size={48} />
            <h2 className="text-2xl font-black text-white">Consultation Confirmed!</h2>
            <p className="text-slate-300 text-xs max-w-md mx-auto">
              Your strategy call has been scheduled for <span className="text-white font-bold">{selectedDate} at {selectedSlot} ({timezone})</span>. A calendar invite and Google Meet link have been sent to your email.
            </p>
            <button onClick={() => setBooked(false)} className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs">
              Book Another Session
            </button>
          </div>
        ) : (
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
            
            {/* Timezone Indicator */}
            <div className="flex items-center justify-between p-4 bg-slate-950 rounded-2xl border border-slate-800">
              <div className="flex items-center gap-2 text-slate-300 font-bold">
                <Globe size={16} className="text-purple-400" /> Detected Time-Zone
              </div>
              <select 
                value={timezone} 
                onChange={(e) => setTimezone(e.target.value)}
                className="bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl text-xs text-white font-bold"
              >
                <option value="PKT (GMT+5)">PKT (Pakistan, GMT+5)</option>
                <option value="UTC (GMT+0)">UTC (GMT+0)</option>
                <option value="EST (GMT-5)">EST (New York, GMT-5)</option>
                <option value="GMT (GMT+1)">GMT (London, GMT+1)</option>
              </select>
            </div>

            {/* Date & Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Calendar size={14} className="text-blue-400" /> Select Date
                </label>
                <input 
                  type="date" 
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs font-bold"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Clock size={14} className="text-emerald-400" /> Available Time Slots
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {slots.map((slot) => (
                    <button 
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`py-2.5 rounded-xl font-bold text-xs border transition-all ${selectedSlot === slot ? "bg-purple-600 text-white border-purple-500 shadow-lg" : "bg-slate-950 text-slate-400 border-slate-800 hover:text-white"}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button 
              onClick={() => setBooked(true)}
              className="w-full py-3.5 bg-purple-600 hover:bg-purple-500 text-white font-bold rounded-xl text-sm shadow-xl flex items-center justify-center gap-2 transition-all"
            >
              Confirm Consultation Booking
            </button>
          </div>
        )}

      </div>
    </main>
  );
}