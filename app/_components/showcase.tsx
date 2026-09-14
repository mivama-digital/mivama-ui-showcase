"use client";

import { cloneElement, useId, type ReactElement, type ReactNode } from "react";
import { Card, Field, FieldError, FieldLabel, Typography } from "@mivabyte/ui";

export function PageIntro({ eyebrow, title, description, count }: {
  eyebrow: string;
  title: string;
  description: string;
  count: string;
}) {
  return (
    <header className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 md:gap-8 items-end p-6 md:p-12 border-b border-border">
      <div>
        <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">{eyebrow}</span>
        <Typography variant="h1" className="mt-2">{title}</Typography>
        <Typography variant="lead" className="mt-2 max-w-2xl">{description}</Typography>
      </div>
      <strong className="text-xs font-medium tracking-wider text-muted-foreground uppercase">{count}</strong>
    </header>
  );
}

export function Section({ index, title, description, children }: {
  index: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="grid grid-cols-1 md:grid-cols-[minmax(160px,0.27fr)_1fr] gap-6 md:gap-12 py-12 md:py-16 border-b border-border scroll-mt-20">
      <div className="space-y-1.5 md:sticky md:top-24 md:self-start">
        <span className="text-xs font-medium tracking-widest text-muted-foreground uppercase">{index}</span>
        <Typography variant="h2" className="mt-1">{title}</Typography>
        <Typography variant="small" className="text-muted-foreground leading-normal block mt-1.5">{description}</Typography>
      </div>
      {children}
    </section>
  );
}

export function Panel({
  name,
  note,
  children,
  wide = false,
  surface = "canvas",
  className = "",
}: {
  name: string;
  note?: string;
  children: ReactNode;
  wide?: boolean;
  surface?: "canvas" | "card" | "transparent";
  className?: string;
}) {
  if (surface === "card") {
    return (
      <Card className={`min-w-0 p-5 md:p-7 border-border rounded-xl shadow-xs ${wide ? "col-span-full " : ""}${className}`}>
        <div className="flex items-center justify-between gap-4 mb-4 text-xs text-muted-foreground">
          <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{name}</span>
          {note ? <span className="font-mono text-[11px] text-muted-foreground/80">{note}</span> : null}
        </div>
        {children}
      </Card>
    );
  }

  const baseSurfaceClass = surface === "transparent"
    ? "p-2 md:p-3"
    : "rounded-xl border border-border/60 bg-muted/20 p-5 md:p-7";

  return (
    <div className={`min-w-0 ${baseSurfaceClass} ${wide ? "col-span-full " : ""}${className}`}>
      <div className="flex items-center justify-between gap-4 mb-4 text-xs text-muted-foreground">
        <span className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">{name}</span>
        {note ? <span className="font-mono text-[11px] text-muted-foreground/80">{note}</span> : null}
      </div>
      {children}
    </div>
  );
}

export function Fixture({ label, children, error, hint }: {
  label: string;
  children: ReactElement<{ id?: string; "aria-describedby"?: string }>;
  error?: string;
  hint?: string;
}) {
  const generatedId = useId();
  const controlId = children.props.id ?? generatedId;
  const errorId = error ? `${controlId}-error` : undefined;
  const hintId = hint ? `${controlId}-hint` : undefined;

  return (
    <Field className="grid gap-2 min-w-0">
      <FieldLabel className="text-xs font-semibold text-foreground" htmlFor={controlId}>{label}</FieldLabel>
      {cloneElement(children, {
        id: controlId,
        "aria-describedby": errorId ?? hintId ?? children.props["aria-describedby"],
      })}
      {hint && !error ? <p className="text-[11px] text-muted-foreground m-0" id={hintId}>{hint}</p> : null}
      {error ? <FieldError className="text-xs" id={errorId}>{error}</FieldError> : null}
    </Field>
  );
}
