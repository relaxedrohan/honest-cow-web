'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_LINKS } from '@/lib/constants';

function Logo() {
  return (
    <div className="flex items-center gap-2.5">
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 34 34" className="h-9 w-9 md:h-10 md:w-10">
        <g transform="translate(1, 2)">
          <ellipse cx="16" cy="18" rx="13" ry="11" fill="#1B4D3E" />
          <path d="M7 10 Q3 3 6 0" stroke="#E8913A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M25 10 Q29 3 26 0" stroke="#E8913A" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <ellipse cx="4" cy="14" rx="4.5" ry="2.5" fill="#2A6B55" transform="rotate(-25 4 14)" />
          <ellipse cx="28" cy="14" rx="4.5" ry="2.5" fill="#2A6B55" transform="rotate(25 28 14)" />
          <circle cx="11" cy="16" r="2.2" fill="white" />
          <circle cx="11" cy="16" r="1.1" fill="#143B2F" />
          <circle cx="21" cy="16" r="2.2" fill="white" />
          <circle cx="21" cy="16" r="1.1" fill="#143B2F" />
          <ellipse cx="16" cy="23" rx="7" ry="4.5" fill="#2A6B55" />
          <circle cx="13.5" cy="23" r="1.2" fill="#1B4D3E" />
          <circle cx="18.5" cy="23" r="1.2" fill="#1B4D3E" />
        </g>
        <path d="M28 28 Q31 24 32 27 Q30 30 28 28" fill="rgba(42,107,85,0.5)" />
      </svg>
      <div className="flex flex-col leading-none">
        <span className="font-display text-lg md:text-xl font-bold tracking-wide text-white">
          HONEST
        </span>
        <span className="font-display text-sm md:text-base font-semibold tracking-widest text-accent">
          COW
        </span>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  return (
    <nav className="font-nav fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between md:h-20">
          {/* Logo — inside its own dark bubble */}
          <Link href="/" className="flex items-center gap-1 rounded-xl bg-primary-dark/90 px-3 py-1.5 backdrop-blur-sm">
            <Logo />
          </Link>

          {/* Desktop Nav Links — inside a frosted bubble */}
          <div className="hidden items-center gap-6 rounded-xl bg-white/90 px-6 py-2.5 shadow-sm backdrop-blur-sm md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-[15px] font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-primary'
                      : 'text-gray-600 hover:text-primary'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-accent" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Desktop CTA Button */}
          <Link
            href="#download"
            className="hidden rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold tracking-wide text-white shadow-sm transition-all duration-300 hover:bg-accent-light md:inline-block"
          >
            Download App
          </Link>

          {/* Mobile Hamburger — inside a small bubble */}
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-lg bg-white/90 shadow-sm backdrop-blur-sm md:hidden"
            aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMobileMenuOpen}
          >
            <span
              className={`block h-0.5 w-5 rounded-full bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-gray-700 transition-all duration-300 ${
                isMobileMenuOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen
            ? 'pointer-events-auto opacity-100'
            : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`absolute top-full left-4 right-4 z-40 mt-2 overflow-hidden rounded-2xl bg-white shadow-xl transition-all duration-300 ease-in-out md:hidden ${
          isMobileMenuOpen
            ? 'max-h-screen opacity-100'
            : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-6 pt-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMobileMenu}
              className={`block border-b border-divider py-3.5 text-[15px] font-medium tracking-wide transition-colors duration-200 last:border-b-0 ${
                pathname === link.href
                  ? 'text-primary'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-5">
            <Link
              href="#download"
              onClick={closeMobileMenu}
              className="block w-full rounded-xl bg-primary py-3 text-center text-sm font-semibold tracking-wide text-white transition-all duration-200 hover:bg-primary-light"
            >
              Download App
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
