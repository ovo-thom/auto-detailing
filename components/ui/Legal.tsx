export function Todo({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded bg-amber-100 px-1.5 py-0.5 font-semibold text-amber-900">
      À compléter : {children}
    </span>
  );
}

export function LegalValue({
  value,
  missing,
}: {
  value: string | null;
  missing: string;
}) {
  return value ? <>{value}</> : <Todo>{missing}</Todo>;
}

export function LegalSection({
  id,
  title,
  children,
}: {
  id?: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28 border-t border-black/10 pt-8">
      <h2 className="font-display text-xl md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-sm leading-7 text-black/70 md:text-base md:leading-8 [&_a]:font-semibold [&_a]:text-aqua-dark [&_a:hover]:underline [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}

export function LegalBody({
  updated,
  children,
}: {
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-pad">
      <div className="container-site max-w-3xl space-y-10">
        <p className="text-sm text-black/55">
          Dernière mise à jour : {updated}
        </p>
        {children}
      </div>
    </div>
  );
}
