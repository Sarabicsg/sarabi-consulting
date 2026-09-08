import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

/**
 * Logo d'une organisation du parcours, affiché en aplat blanc discret
 * sur fond bleu marine (harmonisation avec la direction artistique).
 *
 * La présence du fichier est vérifiée au build : si le logo est absent,
 * le nom est simplement affiché en typographie.
 */
export default function LogoEntreprise({
  nom,
  fichier,
  hauteur = "h-7 md:h-8",
}: {
  nom: string;
  fichier: string;
  /** Classes de hauteur, ajustables selon la forme du logo. */
  hauteur?: string;
}) {
  const present = fs.existsSync(
    path.join(process.cwd(), "public", "logos", fichier)
  );

  if (!present) {
    return (
      <span className="text-[0.95rem] font-medium tracking-[0.12em] text-white/45">
        {nom}
      </span>
    );
  }

  return (
    <Image
      src={`/logos/${fichier}`}
      alt={nom}
      width={300}
      height={80}
      className={`${hauteur} w-auto opacity-60 transition-opacity duration-300 hover:opacity-100`}
    />
  );
}
