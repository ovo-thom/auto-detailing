import Link from "next/link";
import SectionTitle from "../ui/SectionTitle";
import Arrow from "@/components/ui/Arrow";
import Reveal from "@/components/ui/Reveal";
import {
  SparklesIcon,
  BeakerIcon,
  ShieldCheckIcon,
} from "@heroicons/react/24/outline";
import { pricingPlans } from "@/lib/pricing";

const [essentiel, approfondi, complet] = pricingPlans;

const items = [
  {
    icon: SparklesIcon,
    plan: essentiel,
    text: "Aspiration complète, plastiques, vitres, coffre et finitions soignées.",
  },
  {
    icon: BeakerIcon,
    plan: approfondi,
    text: "Sièges, tapis et moquettes traités en profondeur pour éliminer les saletés incrustées.",
  },
  {
    icon: ShieldCheckIcon,
    plan: complet,
    text: "Textiles, cuir et plastiques protégés pour un habitacle soigné jusque dans les moindres détails.",
  },
];
export default function ServicesPreview() {
  return (
    <section className="section-pad">
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <Reveal>
            <SectionTitle
              eyebrow="Mes services"
              title="Chaque détail compte."
            />
          </Reveal>
          <Link href="/prestations" className="btn-light self-start">
            Voir tous les tarifs <Arrow />
          </Link>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {items.map(({ icon: Icon, plan, ...x }, i) => (
            <Reveal key={plan.name} delay={i * 100}>
              <div className="group h-full rounded-3xl border border-black/10 p-7 transition duration-300 hover:-translate-y-2 hover:border-aqua/60 hover:shadow-soft">
                <div className="flex items-center justify-between">
                  <Icon className="h-8 w-8 md:h-9 lg:w-9 text-aqua-dark" />
                  <span className="text-sm font-bold text-aqua-dark">
                    dès {plan.price} €
                  </span>
                </div>
                <h3 className="mt-5 md:mt-10 lg:mt-12 font-display text-2xl font-bold">
                  {plan.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-black/60">{x.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
