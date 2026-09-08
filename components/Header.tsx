"use client";

import { useState } from "react";
import LogoSarabi from "./LogoSarabi";
import { CALENDLY_URL, CTA_PRINCIPAL } from "@/lib/config";

/** Navigation : une ancre par rubrique. */
const LIENS = [
  { href: "#expertise", label: "Expertise" },
  { href: "#methode", label: "Méthode" },
  { href: "#a-propos", label: "À propos" },
  { href: "#cible", label: "Cible" },
];

/**
 * Header minimaliste : logo Sarabi, navigation par ancres, CTA Calendly.
 */
export default function Header() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-marine/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-contenu items-center justify-between px-6 lg:px-10">
        <a href="#accueil" aria-label="Sarabi Consulting — retour en haut de page">
          <LogoSarabi variante="bleu" className="h-10 w-auto md:h-11" priority />
        </a>

        {/* Navigation ordinateur */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-10 lg:flex">
          {LIENS.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              className="text-[0.8rem] font-medium tracking-wide text-marine/80 transition-colors hover:text-dore"
            >
              {lien.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bouton-dore !px-6 !py-2.5"
          >
            {CTA_PRINCIPAL}
          </a>
        </nav>

        {/* Bouton menu mobile */}
        <button
          type="button"
          onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert}
          aria-controls="menu-mobile"
          aria-label={ouvert ? "Fermer le menu" : "Ouvrir le menu"}
          className="flex h-10 w-10 items-center justify-center text-marine lg:hidden"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {ouvert ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            ) : (
              <path d="M4 8h16M4 16h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {ouvert && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-marine/10 bg-white px-6 pb-6 pt-1 lg:hidden"
        >
          {LIENS.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              onClick={() => setOuvert(false)}
              className="block border-b border-marine/5 py-3.5 text-sm font-medium text-marine"
            >
              {lien.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bouton-dore mt-5 block"
          >
            {CTA_PRINCIPAL}
          </a>
        </nav>
      )}
    </header>
  );
}
