"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "SUMMARY", href: "/" },
  { label: "EDUCATION", href: "/education" },
  { label: "EXPERIENCE", href: "/experience" },
  { label: "SKILLS", href: "/skills" },
  { label: "CERTIFICATES", href: "/certificates" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <nav className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-emerald-400/15 bg-[#0a0a0a]/90 px-6 backdrop-blur-md">
        {/* Logo */}
        <Link
          href="/"
          className="font-mono text-[0.8rem] font-bold tracking-[0.15em] text-white"
        >
          <span className="text-emerald-400">PORTOFOLIO</span>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "relative font-mono text-[0.65rem] uppercase tracking-[0.12em] transition-colors duration-200",
                    isActive
                      ? "text-white after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:bg-emerald-400"
                      : "text-gray-400 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA Button */}
        <button className="hidden bg-emerald-400 px-4 py-2 font-mono text-[0.65rem] font-bold uppercase tracking-[0.15em] text-[#0a0a0a] transition-colors hover:bg-emerald-300 md:block">
          HIRE ME
        </button>

        {/* Mobile Toggle */}
        <button
          className="text-white md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-14 z-40 border-b border-emerald-400/15 bg-[#0a0a0a] px-6 py-6 md:hidden">
          <ul className="flex flex-col gap-5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "font-mono text-sm uppercase tracking-widest transition-colors",
                      isActive
                        ? "text-white"
                        : "text-gray-400 hover:text-white",
                    )}
                  >
                    {isActive && (
                      <span className="mr-2 text-emerald-400">—</span>
                    )}
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <button className="mt-6 w-full bg-emerald-400 py-3 font-mono text-xs font-bold uppercase tracking-widest text-[#0a0a0a] hover:bg-emerald-300">
            HIRE ME
          </button>
        </div>
      )}
    </>
  );
}
