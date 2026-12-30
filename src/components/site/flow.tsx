import type { ReactNode } from "react";

export function FlowNode({
  kicker,
  title,
  note,
}: {
  kicker?: string;
  title: string;
  note?: string;
}) {
  const copy = (
    <>
      <p className="font-display text-xl leading-tight text-ink">{title}</p>
      {note ? <p className="mt-1 text-sm leading-relaxed text-muted">{note}</p> : null}
    </>
  );

  if (!kicker) {
    return <div className="border-l-2 border-gold bg-card px-4 py-3">{copy}</div>;
  }

  return (
    <div className="grid grid-cols-[2.25rem_1fr] items-baseline gap-3 border-l-2 border-gold bg-card px-4 py-3">
      <p className="font-display text-2xl leading-none text-gold">{kicker}</p>
      <div>{copy}</div>
    </div>
  );
}

export function FlowDown({ label }: { label?: string }) {
  return (
    <div className="flex items-center gap-3 py-1 pl-4" aria-hidden>
      <span className="h-5 w-px bg-gold" />
      {label ? (
        <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">{label}</span>
      ) : null}
    </div>
  );
}

export function Figure({
  src,
  alt,
  caption,
}: {
  src: string;
  alt: string;
  caption: string;
}) {
  return (
    <figure className="overflow-hidden rounded-3xl border border-line bg-card">
      <img src={src} alt={alt} className="h-auto w-full" />
      <figcaption className="px-4 py-3 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

export function FlowChart({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={label} className="flex flex-col gap-2 rounded-3xl bg-foam p-3 md:p-5">
      {children}
    </div>
  );
}
