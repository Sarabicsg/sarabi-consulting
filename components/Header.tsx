"use client";

import { useState } from "react";
import Link from "next/link";
import LogoSarabi from "./LogoSarabi";
import { CALENDLY_URL } from "@/lib/config";

/** Liens de navigation vers les sections de la page. */
const LIENS = [
  { href: "#expertise", label: "Expertise" },
  { href: "#secteurs", label: "Secteurs" },
  { href: "#a-propos", label: "À propos" },
  { href: "#contact", label: "Contact" },
];

/**
 * En-tête fixe : logo, navigation par ancres et bouton de prise de rendez-vous.
 * Sur mobile, la navigation se replie dans un menu accessible.
 */
export default function Header() {
  const [ouvert, setOuvert] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-marine/10 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-contenu items-center justify-between px-6">
        <Link href="#accueil" aria-label="Sarabi Consulting — retour en haut de page">
          <LogoSarabi variante="bleu" />
        </Link>

        {/* Navigation ordinateur */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-10 lg:flex">
          {LIENS.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              className="text-sm font-medium tracking-wide text-marine transition-colors hover:text-dore"
            >
              {lien.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-sm bg-dore px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Prendre rendez-vous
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
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            {ouvert ? (
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Menu mobile */}
      {ouvert && (
        <nav
          id="menu-mobile"
          aria-label="Navigation mobile"
          className="border-t border-marine/10 bg-white px-6 pb-6 pt-2 lg:hidden"
        >
          {LIENS.map((lien) => (
            <a
              key={lien.href}
              href={lien.href}
              onClick={() => setOuvert(false)}
              className="block border-b border-marine/5 py-3 text-sm font-medium text-marine"
            >
              {lien.label}
            </a>
          ))}
          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block rounded-sm bg-dore px-5 py-3 text-center text-sm font-semibold text-white"
          >
            Prendre rendez-vous
          </a>
        </nav>
      )}
    </header>
  );
}
