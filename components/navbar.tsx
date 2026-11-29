"use client";
import Link from "next/link";
import React from "react";

export default function Navbar() {
  return (
    <nav className="w-full bg-slate-950/80 backdrop-blur border-b border-slate-800 px-6 py-4 flex justify-between items-center text-white sticky top-0 z-50">
      <Link href="/" className="font-bold text-lg bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
        Mohsin AI
      </Link>
      <div className="flex gap-6 text-sm text-slate-300">
        <Link href="/" className="hover:text-white transition">Home</Link>
        <Link href="/admin" className="hover:text-white transition">Admin</Link>
      </div>
    </nav>
  );
}
