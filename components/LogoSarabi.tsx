import Image from "next/image";

/**
 * Logo officiel Sarabi Consulting.
 * Variante « bleu » sur fond clair, variante « blanc » sur fond bleu marine.
 */
export default function LogoSarabi({
  variante = "bleu",
  className = "h-11 w-auto",
  priority = false,
}: {
  variante?: "bleu" | "blanc";
  className?: string;
  priority?: boolean;
}) {
  const src =
    variante === "blanc" ? "/logo-sarabi-blanc.png" : "/logo-sarabi-bleu.png";

  return (
    <Image
      src={src}
      alt="Sarabi Consulting"
      width={420}
      height={107}
      className={className}
      priority={priority}
    />
  );
}
