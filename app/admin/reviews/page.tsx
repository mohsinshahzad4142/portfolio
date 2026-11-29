"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowLeft, Star, EyeOff, Trash2 } from "lucide-react";

export default function AdminReviews() {
  const [reviews, setReviews] = useState([
    { 
      id: 1, 
      client: "Wardan", 
      role: "ceo • Web Apps (Direct / LinkedIn)", 
      date: "Sep 7, 2026, 8:23 AM", 
      text: "Good Work", 
      status: "🟢 Published" 
    }
  ]);

  const toggleHide = (id: number) => {
    setReviews(reviews.map(r => r.id === id ? { ...r, status: r.status.includes("Published") ? "🟡 Hidden" : "🟢 Published" } : r));
    alert("Review visibility updated!");
  };

  const deleteReview = (id: number) => {
    setReviews(reviews.filter(r => r.id !== id));
    alert("Review deleted successfully.");
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6 md:p-12 text-xs">
      <div className="max-w-4xl mx-auto space-y-6">
        <Link href="/admin" className="text-slate-400 hover:text-white flex items-center gap-1 bg-slate-900 w-fit px-3 py-1.5 rounded-full border border-slate-800">
          <ArrowLeft size={14} /> Back to Dashboard
        </Link>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Star className="text-amber-400"/> ⭐ Client Reviews Moderation
        </h1>

        <div className="space-y-4">
          {reviews.length === 0 ? (
            <p className="text-slate-400 p-6 bg-slate-900/50 rounded-2xl border border-slate-800">No reviews found.</p>
          ) : (
            reviews.map((rev) => (
              <div key={rev.id} className="p-6 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-white text-sm">{rev.client}</h3>
                    <p className="text-slate-400 text-[10px]">{rev.role} • {rev.date}</p>
                  </div>
                  <span className="font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-1 rounded-full border border-emerald-900">{rev.status}</span>
                </div>
                
                <div className="space-y-1">
                  <div className="flex text-amber-400 gap-1">⭐⭐⭐⭐⭐</div>
                  <h4 className="font-bold text-white text-sm">&quot;{rev.text}&quot;</h4>
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
                  <button onClick={() => toggleHide(rev.id)} className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold flex items-center gap-1">
                    <EyeOff size={14} /> Hide from Portfolio
                  </button>
                  <button onClick={() => deleteReview(rev.id)} className="px-3 py-1.5 rounded-xl bg-red-950/60 border border-red-900 text-red-400 hover:bg-red-900/80 font-bold flex items-center gap-1">
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}