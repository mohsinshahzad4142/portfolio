"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

    const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/#about" },
    { name: "Services", href: "/services" },
    { name: "Projects", href: "/projects" },
    { name: "Blog", href: "/blog" },
    { name: "Reviews", href: "/reviews" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 px-4 py-2.5">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Profile Image & SEO Brand Title */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-blue-500/80 group-hover:border-blue-400 transition-colors shrink-0 bg-slate-900">
            <Image
              src="/mohsin2.webp"
              alt="Mohsin Shahzad Shahzad"
              fill
              className="object-cover"
              priority
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="font-extrabold text-white text-sm md:text-base leading-tight tracking-tight group-hover:text-blue-400 transition-colors">
              Mohsin Shahzad
            </span>
            <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase">
              Full Stack & AI Dev
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-5 text-xs font-semibold text-slate-300">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`transition-colors hover:text-white ${
                  isActive ? "text-blue-400 font-bold" : "text-slate-300"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Action Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/book-call"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-md shadow-blue-600/20"
          >
            Book Call
          </Link>
        </div>

      </div>
    </header>
  );
}