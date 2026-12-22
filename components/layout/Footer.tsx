import Link from "next/link";
import Image from "next/image";
import { siteInfo } from "@/lib/site";
export default function Footer() {
  return (
    <footer className="bg-ink text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-3">
        <div>
          <div className="font-display text-2xl font-bold">
            {/* FLOW <span className="text-aqua">DETAILING</span> */}
            <Image
              src="/images/flow-detailing-white.svg"
              alt="Flow Detailing"
              width={200}
              height={70}
              className="h-14 w-auto"
            />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">
            Le soin méticuleux de votre habitacle, jusque dans les moindres
            détails.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-aqua">
            Navigation
          </p>
          <div className="grid gap-2 text-sm text-white/60">
            <Link href="/" className="hover:text-aqua">
              Accueil
            </Link>
            <Link href="/prestations" className="hover:text-aqua">
              Prestations & tarifs
            </Link>
            <Link href="/realisations" className="hover:text-aqua">
              Réalisations
            </Link>
            <Link href="/contact" className="hover:text-aqua">
              Contact
            </Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-aqua">
            contact
          </p>
          <p className="text-sm leading-7 text-white/60">
            {siteInfo.location}
            <br />
            <a href={siteInfo.phoneHref} className="hover:text-aqua">
              {siteInfo.phone}
            </a>
            <br />
            <a href={siteInfo.emailHref} className="hover:text-aqua">
              {siteInfo.email}
            </a>
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-xs text-white/55">
        <div className="container-site flex flex-col items-center gap-3 text-center md:flex-row md:justify-between">
          <p>© 2026 Flow Detailing · Tous droits réservés</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <Link href="/mentions-legales" className="hover:text-aqua">
              Mentions légales & confidentialité
            </Link>
            <Link href="/conditions-generales" className="hover:text-aqua">
              Conditions générales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
