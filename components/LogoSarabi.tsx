"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Logo Sarabi Consulting avec repli élégant.
 * Affiche le fichier /public/logo-sarabi-blanc.png ou /public/logo-sarabi-bleu.png
 * s'il est présent ; sinon, un logotype typographique fidèle à la marque.
 */
export default function LogoSarabi({
  variante,
  hauteur = 44,
}: {
  /** "blanc" sur fond bleu, "bleu" sur fond clair. */
  variante: "blanc" | "bleu";
  hauteur?: number;
}) {
  const [absent, setAbsent] = useState(false);
  const src = variante === "blanc" ? "/logo-sarabi-blanc.png" : "/logo-sarabi-bleu.png";
  const couleur = variante === "blanc" ? "text-white" : "text-marine";

  if (absent) {
    // Repli typographique : logotype fidèle à l'identité de marque.
    return (
      <span className={`flex flex-col leading-none ${couleur}`}>
        <span className="text-xl font-extrabold tracking-[0.18em]">SARABI</span>
        <span className="mt-1 text-[0.6rem] font-medium tracking-[0.42em]">
          CONSULTING
        </span>
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt="Sarabi Consulting"
      width={Math.round(hauteur * 3.2)}
      height={hauteur}
      className="h-11 w-auto"
      priority
      onError={() => setAbsent(true)}
    />
  );
}
