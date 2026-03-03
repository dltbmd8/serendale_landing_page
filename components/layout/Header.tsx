"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { name: "Smart Contracts", href: "#" },
  { name: "Services", href: "#" },
  { name: "Solutions", href: "#" },
  { name: "Roadmap", href: "#" },
  { name: "Whitepaper", href: "#" },
];

const socialLinks = [
  { name: "GitHub", href: "https://github.com/", icon: "/icons/github_icon.svg" },
  { name: "Discord", href: "https://discord.com/", icon: "/icons/discord_icon.svg" },
  { name: "Reddit", href: "https://www.reddit.com/", icon: "/icons/reddit_icon.svg" },
  { name: "Twitter", href: "https://x.com/", icon: "/icons/twitter_icon.svg" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="w-full bg-black fixed top-0 left-0 z-50">
      <nav className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-white font-semibold text-lg">
          NeuroFlow
        </div>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex lg:flex gap-8 text-sm text-gray-300">
          {navLinks.map(link => (
            <li key={link.name}>
              <Link
                href={link.href}
                className="hover:text-white transition"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Desktop Social Icons */}
        <ul className="hidden md:flex gap-4">
          {socialLinks.map(link => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
            >
              <Image src={link.icon} alt={link.name} width={20} height={20} />
            </a>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden lg:hidden flex flex-col gap-1.5"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "rotate-45 translate-y-1.5" : ""}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "opacity-0" : ""}`}></span>
          <span className={`w-6 h-0.5 bg-white transition-all ${isOpen ? "-rotate-45 -translate-y-1.5" : ""}`}></span>
        </button>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-black w-full px-6 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <Link
              key={link.name}
              href={link.href}
              className="text-white text-lg hover:text-purple-400 transition"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex gap-4 mt-2">
            {socialLinks.map(link => (
              <a
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
              >
                <Image src={link.icon} alt={link.name} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}