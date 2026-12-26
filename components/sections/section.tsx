import type { ReactNode } from "react";

export function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t">
      <div className="page grid gap-8 py-20 lg:grid-cols-[13rem_1fr] lg:gap-16">
        <h2 id={`${id}-title`} className="text-2xl font-medium tracking-tight">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
