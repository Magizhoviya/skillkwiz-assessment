"use client";

import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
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

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMenuOpen]);

  return (
    <header className="sticky top-0 left-0 right-0 z-50 w-full bg-[#00418d] text-white shadow-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-[72px] gap-4">
          {/* Brand Logo: emblem asset + visible "skillKwiz" wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 rounded-md px-1 py-1 focus-visible:outline-[#f6c648]"
            aria-label="skillKwiz Home"
          >
            <Image
              src="/images/logo.png"
              alt="skillKwiz emblem"
              width={44}
              height={43}
              priority
              className="w-9 h-9 md:w-11 md:h-11 object-contain shrink-0"
            />
            <span className="text-xl md:text-2xl font-bold tracking-tight leading-none whitespace-nowrap">
              <span className="text-white">skill</span>
              <span className="text-[#f6c648]">Kwiz</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative px-3 lg:px-4 py-2 text-sm lg:text-base font-medium rounded-md transition-colors whitespace-nowrap ${
                    isActive
                      ? "text-[#f6c648]"
                      : "text-white/95 hover:text-[#f6c648] hover:bg-white/10"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-3 right-3 bottom-0.5 h-0.5 bg-[#f6c648] rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Sign Up CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <Link
              href="/signup"
              className={`inline-flex items-center justify-center px-5 py-2 rounded-full text-sm lg:text-base font-semibold transition-all shadow-sm whitespace-nowrap ${
                pathname === "/signup"
                  ? "bg-[#f6c648] text-[#00418d]"
                  : "bg-[#f73e5d] text-white hover:bg-[#e12d4b]"
              }`}
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile actions */}
          <div className="flex md:hidden items-center gap-2 shrink-0">
            <Link
              href="/signup"
              className="inline-flex items-center justify-center px-3.5 py-1.5 rounded-full text-sm font-semibold bg-[#f73e5d] text-white hover:bg-[#e12d4b] transition-colors whitespace-nowrap"
            >
              Sign Up
            </Link>
            <button
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-white/10 focus-visible:outline-[#f6c648]"
              onClick={() => setIsMenuOpen((prev) => !prev)}
              aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="md:hidden border-t border-white/15 bg-[#042578] shadow-lg"
        >
          <div className="px-4 py-3 flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setIsMenuOpen(false)}
                  className={`px-4 py-2.5 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? "bg-white/15 text-[#f6c648]"
                      : "text-white hover:bg-white/10"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/signup"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 px-4 py-2.5 rounded-lg text-center text-base font-semibold bg-[#f73e5d] text-white hover:bg-[#e12d4b] transition-colors"
            >
              Sign Up
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
