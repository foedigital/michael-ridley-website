"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const navLinks = [
  { href: "/standup", label: "Stand-Up" },
  { href: "/podcasts", label: "Podcasts" },
  { href: "/tour", label: "Tour" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-black/95 backdrop-blur-md shadow-lg shadow-black/20"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            onClick={closeMobileMenu}
          >
            <div className="relative w-12 h-12 rounded-lg overflow-hidden transition-transform group-hover:scale-110">
              <Image
                src="/images/ridley-radio-logo.jpg"
                alt="Ridley Radio"
                fill
                className="object-cover"
              />
            </div>
            <span
              className="text-xl font-bold tracking-tight hidden sm:block"
              style={{ color: "var(--color-primary)" }}
            >
              MICHAEL RIDLEY
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-gray-300 hover:text-white font-medium transition-colors relative group"
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 w-0 h-0.5 transition-all duration-300 group-hover:w-full"
                  style={{ backgroundColor: "var(--color-primary)" }}
                />
              </Link>
            ))}
            <Link
              href="/tour"
              className="px-6 py-2.5 font-bold text-black rounded-full transition-all hover:scale-105 hover:shadow-lg btn-shine"
              style={{
                backgroundColor: "var(--color-primary)",
                boxShadow: "0 0 20px rgba(245, 166, 35, 0.3)",
              }}
            >
              Get Tickets
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
            onClick={toggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            mobileMenuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="py-4 space-y-1 bg-black/90 rounded-lg mb-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block px-4 py-3 text-gray-300 hover:text-white hover:bg-white/10 font-medium rounded-lg transition-colors"
                onClick={closeMobileMenu}
              >
                {link.label}
              </Link>
            ))}
            <div className="px-4 pt-4">
              <Link
                href="/tour"
                className="block w-full text-center px-6 py-3 font-bold text-black rounded-full transition-transform hover:scale-105"
                style={{ backgroundColor: "var(--color-primary)" }}
                onClick={closeMobileMenu}
              >
                Get Tickets
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
