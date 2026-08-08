"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Courses", href: "/courses" },
    { name: "Placements", href: "/placement" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-slate-900/80 backdrop-blur-md border-b border-white/10 py-4 shadow-xl" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-16 h-16 bg-white rounded-xl flex items-center justify-center p-1 shadow-lg">
            <img src="/logo.png" alt="Sheel Institute Logo" className="object-contain w-full h-full" onError={(e) => {
                e.currentTarget.style.display = 'none';
            }} />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-xl leading-none text-slate-900 dark:text-white tracking-wider">SHEEL</span>
            <span className="text-[10px] tracking-widest text-cyan uppercase font-semibold">Institute</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:text-white transition-colors hover:text-cyan"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-full bg-cyan/10 text-cyan border border-cyan/30 hover:bg-cyan hover:text-slate-900 transition-all font-medium text-sm glow-cyan"
            >
              Apply Now
            </Link>
          </div>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-slate-700 dark:text-slate-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-slate-50 dark:bg-slate-900/95 backdrop-blur-lg border-b border-slate-200 dark:border-white/10 p-6 flex flex-col gap-4 shadow-2xl">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-medium text-slate-700 dark:text-slate-300 hover:text-cyan transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center justify-between pt-6 border-t border-slate-200 dark:border-white/10 mt-6">
            <ThemeToggle />
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-5 py-3 rounded-xl bg-cyan text-slate-900 text-center font-bold"
            >
              Apply Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
