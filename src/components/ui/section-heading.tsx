import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";

export function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto mb-10 flex max-w-3xl flex-col items-center text-center">
      <Badge>{eyebrow}</Badge>
      <h2 className="mt-4 font-serif text-4xl leading-tight text-primary sm:text-5xl">{title}</h2>
      {children ? <p className="mt-4 max-w-2xl text-base leading-7 text-muted-ink">{children}</p> : null}
    </div>
  );
}
