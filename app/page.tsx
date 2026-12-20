import Link from "next/link";
import Image from "next/image";
import ServicesPreview from "@/components/sections/ServicesPreview";
import BeforeAfter from "@/components/ui/BeforeAfter";
import SectionTitle from "@/components/ui/SectionTitle";
import HexLayer from "@/components/ui/HexLayer";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import Cta from "@/components/sections/Cta";
import { MapPinIcon, SparklesIcon } from "@heroicons/react/24/outline";
import { homeImages as img } from "@/lib/images";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Nettoyage intérieur voiture à Saint-Nicolas (Liège)",
  description:
    "Flow Detailing propose le nettoyage intérieur et le detailing automobile à Saint-Nicolas, près de Liège. Un travail soigné, adapté à chaque véhicule.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="container-site py-6">
        <div className="relative min-h-[560px] overflow-hidden rounded-[2.5rem] bg-ink md:min-h-[620px] lg:min-h-[650px]">
          <Image
            src={img.hero}
            alt="Habitacle noir et poste de conduite d'une Audi"
            fill
            priority
            sizes="(min-width: 1360px) 1280px, 100vw"
            className="object-cover opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/35 to-transparent" />
          <div className="hex-bg absolute right-0 top-0 h-full w-1/3">
            <HexLayer glow />
          </div>
          <div className="relative flex min-h-[560px] max-w-3xl flex-col justify-center px-7 py-14 text-white md:min-h-[520px] md:px-12 md:py-16 lg:min-h-[650px] lg:px-16 lg:py-20">
            <h1 className="mb-6 text-[11px] md:text-xs font-semibold md:font-bold uppercase tracking-[.26em] text-aqua">
              Nettoyage intérieur de voiture à Saint-Nicolas, près de Liège
            </h1>
            <p className="display text-5xl md:text-6xl lg:text-[88px]">
              Votre intérieur.
              <br />
              <span className="text-aqua">Comme neuf.</span>
            </p>
            <p className="mt-7 max-w-lg text-base leading-7 text-white/65">
              Chaque véhicule est différent. J'adapte le nettoyage à son état
              pour un résultat soigné jusque dans les moindres détails.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="water-shine relative overflow-hidden rounded-full bg-aqua px-6 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-1"
              >
                Obtenir un devis <Arrow />
              </Link>
              <Link
                href="/realisations"
                className="rounded-full border border-white/30 px-6 py-3.5 text-sm font-bold transition hover:bg-white hover:text-ink"
              >
                Voir nos réalisations
              </Link>
            </div>
          </div>
          <div className="absolute bottom-7 right-8 hidden gap-8 text-white md:flex">
            <div className="flex flex-col items-center space-y-1">
              <b className="font-display">
                <MapPinIcon className="h-8 w-8" />
              </b>
              <span className="block text-[10px] uppercase tracking-widest text-white/50">
                Province de Liège
              </span>
            </div>
            <div className="flex flex-col items-center space-y-1">
              <b className="font-display text-2xl">
                <SparklesIcon className="h-8 w-8" />
              </b>
              <span className="block text-[10px] uppercase tracking-widest text-white/50">
                Service personnalisé
              </span>
            </div>
          </div>
          {/* <div className="absolute bottom-7 right-8 hidden gap-8 text-white md:flex">
            <div>
              <b className="font-display text-2xl">250+</b>
              <span className="block text-[10px] uppercase tracking-widest text-white/50">
                véhicules traités
              </span>
            </div>
            <div>
              <b className="font-display text-2xl">4.9/5</b>
              <span className="block text-[10px] uppercase tracking-widest text-white/50">
                avis clients
              </span>
            </div>
          </div> */}
        </div>
      </section>
      <ServicesPreview />
      <section className="section-pad bg-ink text-white">
        <div className="container-site">
          <Reveal>
            <SectionTitle
              dark
              eyebrow="Avant / Après"
              title="Le détail change tout."
              text="Faites glisser le curseur pour voir le travail réalisé."
            />
          </Reveal>
          <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {img.comparisons.map((item, i) => (
              <Reveal key={item.label} delay={i * 100}>
                <BeforeAfter
                  before={item.before}
                  after={item.after}
                  label={item.label}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section-pad overflow-hidden bg-surface">
        <div className="container-site grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative">
            <Image
              src={img.workMethodImage}
              alt="Habitacle propre d’une Volkswagen Golf 8 après nettoyage intérieur"
              width={457}
              height={487}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="
            aspect-[4/5] w-full rounded-[2.5rem] object-cover
            min-[600px]:h-[440px] min-[500px]:aspect-auto
            min-[600px]:object-[center_45%]
            lg:h-auto lg:aspect-[4/5]
            "
            />
            <div className="absolute -bottom-4 -right-2 rounded-3xl bg-aqua p-5 md:-bottom-6 md:right-[-30px] md:p-7">
              <span className="font-display text-4xl font-bold md:text-5xl">
                100%
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-widest md:text-xs">
                fait à la main
              </span>
            </div>
          </Reveal>
          <Reveal className="lg:pl-12" delay={100}>
            <SectionTitle
              eyebrow="Pourquoi Flow Detailing"
              title="De la patience. De la précision."
              text="Chaque véhicule est nettoyé avec le même soin, qu'il s'agisse d'une citadine, d'un SUV ou d'un utilitaire. J'utilise des produits adaptés à chaque surface et je prends le temps nécessaire pour obtenir un résultat propre et durable."
            />
            <div className="mt-9 grid grid-cols-2 gap-6 border-t border-black/10 pt-7">
              <div>
                <b className="font-display text-lg">Produits adaptés</b>
                <p className="mt-2 text-sm text-black/60">
                  Des produits adaptés à chaque matériau.
                </p>
              </div>
              <div>
                <b className="font-display text-lg">Résultat durable</b>
                <p className="mt-2 text-sm text-black/60">
                  Une finition soignée à chaque intervention
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
      <Cta
        eyebrow="Votre voiture mérite mieux"
        title="Prêt à retrouver un intérieur impeccable ?"
        text="Une question sur la formule adaptée à votre véhicule ? Contactez-moi."
      />
    </>
  );
}
