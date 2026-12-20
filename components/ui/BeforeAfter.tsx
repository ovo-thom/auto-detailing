"use client";
import { useState } from "react";
import Image from "next/image";

const imageSizes = "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw";

export default function BeforeAfter({
  before,
  after,
  label,
  subtitle,
}: {
  before: string;
  after: string;
  label: string;
  subtitle?: string;
}) {
  const [pos, setPos] = useState(50);
  const description = subtitle ? `${label} · ${subtitle}` : label;
  return (
    <div className="group">
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-gray-100 shadow-soft">
        <Image
          src={after}
          alt={`${description} — résultat après nettoyage`}
          fill
          sizes={imageSizes}
          className="object-cover"
        />
        <div
          className="absolute inset-y-0 left-0 overflow-hidden"
          style={{ width: `${pos}%` }}
        >
          <div
            className="absolute inset-y-0 left-0"
            style={{ width: `${10000 / pos}%` }}
          >
            <Image
              src={before}
              alt={`${description} — état avant nettoyage`}
              fill
              sizes={imageSizes}
              className="object-cover"
            />
          </div>
        </div>
        <div className="absolute bottom-4 left-4 rounded-full bg-ink/80 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
          Avant
        </div>
        <div className="absolute bottom-4 right-4 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-ink">
          Après
        </div>
        <div
          className="pointer-events-none absolute bottom-0 top-0 w-px bg-white"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-sm text-ink shadow">
            ↔
          </span>
        </div>
        <input
          aria-label="Comparer avant et après"
          type="range"
          min="2"
          max="98"
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
        />
      </div>
      <p className="mt-4 font-display text-xl font-bold">{label}</p>
      {subtitle && <p className="mt-1 text-sm text-black/60">{subtitle}</p>}
    </div>
  );
}
