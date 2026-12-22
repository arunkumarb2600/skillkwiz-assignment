"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
];

export default function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="w-full fixed top-0 left-0 z-50">
      <nav className="w-full bg-white text-[#1f2a44] shadow-md border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4 px-4 md:px-6 py-2">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 py-1 shrink-0" aria-label="SkillKwiz home">
            <div className="flex items-center gap-3">
              <div className="relative h-12 w-12 md:h-14 md:w-14 shrink-0">
                <Image
                  src="/images/logo.png"
                  alt="SkillKwiz logo"
                  fill
                  className="object-contain"
                  sizes="56px"
                  priority
                />
              </div>
              <div className="leading-none">
                <div
                  className="font-bold tracking-tight"
                  style={{
                    fontFamily: '"Aardvark Cafe", "Trebuchet MS", "Comic Sans MS", cursive',
                    color: "#69226F",
                    fontSize: "36px",
                    lineHeight: 1,
                  }}
                >
                  Skill<span style={{ color: "#69226F" }}>Kwiz</span>
                </div>
                <div
                  className="mt-1"
                  style={{
                    fontFamily: '"GardensC", "Georgia", "Times New Roman", serif',
                    color: "#000000",
                    fontSize: "16px",
                    lineHeight: 1.1,
                    letterSpacing: "0.2px",
                  }}
                >
                  How much do you know ?
                </div>
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex md:items-center md:justify-center md:gap-1">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative group py-4 px-3 lg:px-4 text-sm lg:text-base font-medium transition-all ${
                    active ? "text-[#00418d]" : "text-[#334155] hover:text-[#00418d]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute left-2 right-2 bottom-2 h-0.5 bg-gradient-to-r from-[#48caed] to-[#ff9d00] transform origin-left transition-transform duration-300 ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Desktop Sign Up */}
          <div className="hidden md:flex items-center">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-5 py-2.5 text-sm font-semibold text-white shadow hover:bg-[#e03452] transition-colors"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[#1f2a44] focus:outline-none z-20 ml-auto p-2"
            onClick={() => setIsMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden flex flex-col items-stretch pb-4 px-4 bg-white border-t border-gray-200 shadow-sm">
            {navItems.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-3 text-base text-center rounded-md ${
                    active ? "text-[#00418d] font-semibold bg-blue-50" : "text-[#334155] hover:bg-gray-50"
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/signup"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#f73e5d] px-5 py-3 text-base font-semibold text-white shadow hover:bg-[#e03452] transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              Sign Up
            </Link>
          </div>
        )}
      </nav>
    </div>
  );
}
