"use client";

import Link from "next/link";
import { Button } from "./Button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8 md:py-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="relative h-8 w-8 rounded-full bg-gradient-to-tr from-[#6e00ff] to-[#00d4ff] p-[2px]">
            <div className="h-full w-full rounded-full bg-slate-950" />
          </div>
          <span className="text-lg font-semibold text-slate-900">
            Quik Pay
          </span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-slate-900"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm hover:bg-slate-50"
          >
            
            <span className="text-lg">
              
              
              
            </span>
          </button>
          <Button
            variant="ghost"
            className="hidden border border-slate-200 bg-white px-5 py-2 text-sm font-medium text-slate-800 shadow-sm hover:bg-slate-50 md:inline-flex"
          >
            Sign In
          </Button>
          <Link href="/merchant">
            <Button className="bg-[#ff00b8] px-5 py-2 text-sm font-semibold text-white shadow-md shadow-[#ff00b8]/40 hover:bg-[#e000a4]">
              Merchant Portal
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
