"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Photo professionnelle de la fondatrice avec repli élégant.
 * Affiche /public/photo-nalyssa.jpg si le fichier est présent ; sinon,
 * un espace réservé sobre aux couleurs de la marque (sans photo générique).
 */
export default function PortraitFondatrice() {
  const [absent, setAbsent] = useState(false);

  if (absent) {
    return (
      <div
        role="img"
        aria-label="Emplacement réservé à la photo de Nalyssa Kololo, fondatrice de Sarabi Consulting"
        className="flex aspect-[4/5] w-full flex-col items-center justify-center border border-dore/40 bg-marine"
      >
        <span className="flex h-24 w-24 items-center justify-center rounded-full border border-dore text-3xl font-bold tracking-widest text-dore">
          NK
        </span>
        <p className="mt-6 text-sm font-semibold tracking-[0.25em] text-white/80">
          NALYSSA KOLOLO
        </p>
        <p className="mt-2 text-xs tracking-widest text-dore">FONDATRICE</p>
      </div>
    );
  }

  return (
    <Image
      src="/photo-nalyssa.jpg"
      alt="Nalyssa Kololo, fondatrice de Sarabi Consulting"
      width={720}
      height={900}
      className="aspect-[4/5] w-full object-cover"
      onError={() => setAbsent(true)}
    />
  );
}
