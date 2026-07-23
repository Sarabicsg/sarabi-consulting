"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Symbole Sarabi (icône seule) avec repli élégant.
 * Affiche /public/symbole-sarabi.png s'il est présent ; sinon,
 * une évocation abstraite du symbole (cercle + croissant doré) en SVG.
 */
export default function SymboleSarabi({
  taille = 96,
  className = "",
}: {
  taille?: number;
  className?: string;
}) {
  const [absent, setAbsent] = useState(false);

  if (absent) {
    return (
      <svg
        width={taille}
        height={taille}
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={className}
      >
        <circle cx="29" cy="32" r="24" fill="currentColor" opacity="0.9" />
        <path d="M42 10a28 28 0 0 1 0 44 24 24 0 0 0 0-44z" fill="#AE8101" />
      </svg>
    );
  }

  return (
    <Image
      src="/symbole-sarabi.png"
      alt="Symbole Sarabi Consulting"
      width={taille}
      height={taille}
      className={className}
      onError={() => setAbsent(true)}
    />
  );
}
