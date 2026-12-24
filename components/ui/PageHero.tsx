import { PaintBrushIcon } from "@heroicons/react/24/outline";
import HexLayer, { type HexEffect } from "@/components/ui/HexLayer";

export type HeroTone = "surface" | "petrol" | "night" | "graphite";

const darkTones = {
  petrol: "bg-petrol",
  night: "bg-night",
  graphite: "bg-graphite",
};

export default function PageHero({
  eyebrow,
  title,
  accent,
  text,
  hexEffect = "glow",
  tone = "surface",
}: {
  eyebrow: string;
  title: string;
  accent: React.ReactNode;
  text: string;
  // Façon dont les hexagones s'allument, propre à chaque page.
  hexEffect?: HexEffect;
  // Teinte du fond, pour reconnaître la page au premier coup d'œil.
  tone?: HeroTone;
}) {
  const dark = tone !== "surface";

  return (
    <section
      className={`relative overflow-hidden border-b ${
        tone === "surface"
          ? "border-black/5 bg-surface"
          : `border-white/5 text-white ${darkTones[tone]}`
      }`}
    >
      {dark && (
        // Lueur turquoise qui semble venir des hexagones
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,199,195,0.18),transparent_60%)]" />
      )}
      <div
        className={`hex-bg absolute right-0 top-0 h-full w-1/3 ${
          dark ? "" : "opacity-80"
        }`}
      >
        <HexLayer effect={hexEffect} />
      </div>
      <div className="container-site relative py-12 md:py-16 lg:py-24">
        <h1 className={`eyebrow ${dark ? "!text-aqua" : ""}`}>
          <PaintBrushIcon
            aria-hidden="true"
            className={`h-6 w-6 shrink-0 ${dark ? "text-aqua" : "text-aqua-dark"}`}
          />
          {eyebrow}
        </h1>
        <p className="display max-w-5xl text-[2.1rem] leading-[0.94] sm:text-6xl md:text-6xl lg:text-[82px] xl:text-[86px]">
          {title}{" "}
          <span className={dark ? "text-aqua" : "text-aqua-dark"}>
            {accent}
          </span>
        </p>
        <p
          className={`mt-6 max-w-xl lg:max-w-2xl text-base leading-7 ${
            dark ? "text-white/65" : "text-black/55"
          }`}
        >
          {text}
        </p>
      </div>
    </section>
  );
}
