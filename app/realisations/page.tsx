import Image from "next/image";
import PageHero from "@/components/ui/PageHero";
import BeforeAfter from "@/components/ui/BeforeAfter";
import Reveal from "@/components/ui/Reveal";
import Cta from "@/components/sections/Cta";

import {
  galleryPhotos,
  comparisonProjects,
  detailingSteps,
} from "@/lib/realisationsData";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Nettoyage intérieur voiture : photos avant / après",
  description:
    "Photos avant / après de nettoyage intérieur : Fiat Doblò, Volkswagen Golf 8 et Fiat 500. Flow Detailing, à Saint-Nicolas, près de Liège.",
  path: "/realisations",
});

export default function Realisations() {
  return (
    <>
      <PageHero
        eyebrow="Réalisations de nettoyage intérieur"
        title="Des résultats qui"
        accent={
          <>
            parlent <span className="whitespace-nowrap">d’eux-mêmes.</span>
          </>
        }
        text="Découvrez quelques transformations réalisées sur des véhicules aux états et besoins différents. Chaque intervention est adaptée pour obtenir le meilleur résultat possible."
        hexEffect="reflect"
        tone="petrol"
      />

      <section className="section-pad">
        <div className="container-site">
          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3 xl:gap-10">
            {comparisonProjects.map((project, i) => (
              <Reveal key={project.name} delay={i * 100}>
                <BeforeAfter
                  before={project.before}
                  after={project.after}
                  label={project.name}
                  subtitle={project.subtitle}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad bg-ink text-white">
        <div className="container-site">
          <Reveal className="mb-9 flex flex-col justify-between gap-4 md:mb-12 md:flex-row md:items-end md:gap-5">
            <div>
              <p className="eyebrow !text-aqua">Journal d’atelier</p>

              <h2 className="display text-3xl sm:text-4xl md:text-5xl xl:text-6xl">
                Dernières transformations.
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-6 text-white/60">
              Des habitacles tels que je les rends à leur propriétaire.
            </p>
          </Reveal>

          <div className="grid auto-rows-[220px] gap-4 md:auto-rows-[240px] md:grid-cols-2 xl:grid-cols-3 xl:gap-5">
            {galleryPhotos.map((photo, i) => (
              <Reveal
                key={photo.src}
                delay={(i % 3) * 100}
                className={i === 0 ? "md:row-span-2" : ""}
              >
                <figure className="group relative h-full overflow-hidden rounded-3xl">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <Reveal className="container-site mb-10 max-w-3xl md:mb-12 lg:mb-14">
          <p className="eyebrow">Ma méthode</p>

          <h2 className="display text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
            Trois étapes, aucun raccourci.
          </h2>

          <p className="mt-4 max-w-2xl text-sm leading-6 text-black/60 md:mt-5 md:text-base md:leading-7">
            De l’évaluation aux finitions, chaque étape est réalisée avec soin
            pour nettoyer efficacement l’habitacle tout en respectant les
            différentes surfaces.
          </p>
        </Reveal>

        <div className="container-site grid gap-7 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {detailingSteps.map((step, i) => (
            <Reveal
              key={step.id}
              delay={i * 100}
              className="border-t border-black/15 pt-6"
            >
              <span className="text-xs font-bold text-aqua-dark">
                {step.id}
              </span>

              <h3 className="mt-4 font-display text-xl font-bold md:text-2xl">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-black/60">
                {step.description}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <Cta
        eyebrow="Votre véhicule, le prochain ?"
        title="À votre tour de retrouver un intérieur impeccable."
        text="Parlez-moi de votre véhicule et de son état, je vous conseillerai la formule la plus adaptée."
      />
    </>
  );
}
