"use client";

import { useState } from "react";

const navLinks = [
  { label: "services", href: "#what-we-do" },
  { label: "process", href: "#step-by-step" },
  { label: "work", href: "#projects" },
  { label: "reviews", href: "#testimonial" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <div className="nav-wrapper">
        <nav className="nav">
          <a href="#hero" className="nav-logo" aria-label="Home">
            <svg width="21" height="22" viewBox="0 0 21 22" fill="none">
              <use href="#logo-w" />
            </svg>
          </a>
          <div className="nav-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="nav-link">
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="https://cal.com/wayformstudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-cta hide-mobile"
          >
            <span className="nav-cta-text">Book a Call</span>
          </a>
          <button
            className="nav-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              {menuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </nav>
      </div>
      <div className={`mobile-menu ${menuOpen ? "open" : ""}`}>
        <button
          className="mobile-menu-close"
          onClick={() => setMenuOpen(false)}
          aria-label="Close menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-menu-link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href="https://cal.com/wayformstudio/"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary"
          style={{ fontSize: "18px", padding: "10px 24px" }}
          onClick={() => setMenuOpen(false)}
        >
          Book a Call
        </a>
      </div>
    </>
  );
}
