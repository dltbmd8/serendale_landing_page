"use client";
import Image from "next/image";
import { useState } from "react";

const footerLinks = {
  Product: ["Features", "Pricing", "Integrations", "Demo"],
  Company: ["About Us", "Careers", "Blog", "Contact"],
  Resources: ["Docs", "Support", "Guides", "API"],
};

const socialLinks = [
  { name: "Twitter", href: "https://x.com/", icon: "/icons/twitter_icon.svg" },
  { name: "Discord", href: "https://discord.com/", icon: "/icons/discord_icon.svg" },
  { name: "GitHub", href: "https://github.com/", icon: "/icons/github_icon.svg" },
];

export const Footer = () => {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section);
  };

  return (
    <footer className="bg-black text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        {/* Desktop */}
        <div className="hidden md:flex justify-between gap-10">
          {/* Left: Logo + Description */}
          <div className="max-w-sm">
            <div className="text-white font-semibold text-lg">
            NeuroFlow
            </div>
            <p className="mt-4 text-white/70">
              NeuroFlow is an AI-powered platform that accelerates analytics, reduces fraud, and secures enterprise data.
            </p>
          </div>

          {/* Right: Links */}
          <div className="flex gap-10">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h3 className="font-semibold mb-4">{section}</h3>
                <ul className="space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white/70 hover:text-white transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social links */}
          <div className="flex flex-col gap-2 justify-end">
            <h3 className="font-semibold mb-2">Follow us</h3>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a key={s.name} href={s.href} aria-label={s.name}>
                  <Image src={s.icon} alt={s.name} width={24} height={24} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col gap-6">
          {/* Logo + description */}
          <div className="text-center">
          <div className="text-white font-semibold text-lg">
            NeuroFlow
            </div>
            <p className="mt-4 text-white/70 text-sm">
              NeuroFlow is an AI-powered platform that accelerates analytics, reduces fraud, and secures enterprise data.
            </p>
          </div>

          {/* Accordion for links */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section} className="border-t border-white/15 pt-3">
              <button
                className="flex justify-between w-full text-left font-semibold"
                onClick={() => toggleSection(section)}
              >
                {section}
                <span>{openSection === section ? "-" : "+"}</span>
              </button>
              {openSection === section && (
                <ul className="mt-2 space-y-2 pl-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-white/70 hover:text-white transition">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Social links centered */}
          <div className="flex justify-center gap-4 mt-4">
            {socialLinks.map((s) => (
              <a key={s.name} href={s.href} aria-label={s.name}>
                <Image src={s.icon} alt={s.name} width={24} height={24} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;