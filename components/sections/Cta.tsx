import Link from "next/link";
import HexLayer from "@/components/ui/HexLayer";
import Reveal from "@/components/ui/Reveal";
type CtaProps = {
  eyebrow: string;
  title: string;
  text: string;
  buttonText?: string;
};

export default function Cta({
  eyebrow,
  title,
  text,
  buttonText = "Demander mon devis",
}: CtaProps) {
  return (
    <section className="section-pad">
      <Reveal className="container-site">
        <div className="relative mx-auto max-w-[1180px] overflow-hidden rounded-[2.5rem] bg-aqua px-7 py-10 text-center md:px-16 md:py-14 lg:py-20">
          <div className="hex-bg absolute inset-0 opacity-50">
            <HexLayer />
          </div>
          <div className="relative">
            <p className="mb-4 text-[11px] font-bold uppercase tracking-[.24em] text-white/80 md:mb-5 md:text-xs">
              {eyebrow}
            </p>
            <h2 className="display mx-auto max-w-3xl text-2xl md:text-3xl lg:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-sm leading-6 text-black/60">
              {text}
            </p>
            <Link href="/contact" className="btn-primary mt-8">
              {buttonText}
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
