"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AlignJustify, ArrowUpRight, X } from "lucide-react";
import Menubar from "@/components/navigation/Menubar";

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (menuOpen && target && !target.closest("#mobile-menu")) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06] bg-[rgba(251,251,250,0.88)] backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between">
        <Link href="/" className="group flex items-center gap-3" aria-label="Harshil Shah home">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-[#111827] text-sm font-bold text-white transition-transform group-hover:-rotate-6">
            HS
          </span>
          <span className="hidden text-sm font-bold tracking-tight sm:block">Harshil Shah</span>
        </Link>

        <Menubar home />

        <div className="flex items-center gap-2">
          <Link
            href="/contact"
            className="hidden items-center gap-2 rounded-full bg-[#111827] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#7055d9] sm:flex"
          >
            Let&apos;s talk
            <ArrowUpRight size={16} />
          </Link>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            className="grid h-11 w-11 place-items-center rounded-full border border-[#e7e9ee] bg-white sm:hidden"
            onClick={(event) => {
              event.stopPropagation();
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? <X size={20} /> : <AlignJustify size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-menu" className="absolute inset-x-0 top-20 border-b border-[#e7e9ee] bg-white px-5 py-6 sm:hidden">
          <div className="flex flex-col gap-1">
            {[["/", "Home"], ["/projects", "Projects"], ["/about", "About"], ["/contact", "Contact"]].map(([href, label]) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`rounded-xl px-4 py-3 text-lg font-bold ${pathname === href ? "bg-[#f1efff] text-[#7055d9]" : "text-[#344054]"}`}
              >
                {label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
