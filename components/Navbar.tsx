"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { name: "Home", href: "/", active: true },
  { name: "Shop", href: "/shop" },
  { name: "Blazer", href: "/shop/blazer" },
  { name: "Cart", href: "/cart" },
  { name: "Checkout", href: "/checkout" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl dark:bg-slate-950/80">
      <div className="flex justify-between items-center w-full px-6 md:px-12 h-20 md:h-24 max-w-[1920px] mx-auto">
        <div className="text-2xl font-bold tracking-tighter text-[#00003c] dark:text-white">
          GILL
        </div>

        {/* Desktop */}
        <div className="hidden md:flex gap-10 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`font-manrope uppercase tracking-[0.1em] text-[11px] font-semibold pb-1 transition-all ${
                link.active
                  ? "text-[#00003c] dark:text-white border-b border-[#00003c]"
                  : "text-slate-400 dark:text-slate-500 hover:text-[#00003c]"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 md:gap-6">
          <button className="text-[#00003c] dark:text-slate-100 hover:opacity-70">
            <span className="material-symbols-outlined">search</span>
          </button>
          <button className="text-[#00003c] dark:text-slate-100 hover:opacity-70">
            <span className="material-symbols-outlined">shopping_bag</span>
          </button>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-[#00003c] dark:text-white"
            onClick={() => setOpen(!open)}
          >
            <span className="material-symbols-outlined">
              {open ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="flex flex-col px-6 pb-6 gap-6 bg-white dark:bg-slate-950">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`font-manrope uppercase tracking-[0.1em] text-sm font-semibold ${
                link.active
                  ? "text-[#00003c] dark:text-white"
                  : "text-slate-400 dark:text-slate-500"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
