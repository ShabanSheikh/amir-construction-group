"use client";

import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  function close() {
    setOpen(false);
  }

  return (
    <header className="site-header">
      <a className="brand" href="#top" onClick={close}>
        <span className="brand-mark">
          <span>ACG</span>
        </span>
        <span className="brand-text">
          <span className="brand-name">Amir Construction Group</span>
          <span className="brand-place">Jutial, Gilgit</span>
        </span>
      </a>
      <button
        className="nav-toggle"
        type="button"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Close" : "Menu"}
      </button>
      <nav id="site-nav" className={open ? "site-nav open" : "site-nav"} aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={close}>
            {link.label}
          </a>
        ))}
        <a className="nav-wa" href="https://wa.me/923498901846" target="_blank" rel="noopener noreferrer">
          WhatsApp
        </a>
      </nav>
    </header>
  );
}
