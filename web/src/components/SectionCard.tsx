import { ReactNode } from "react";

type SectionCardProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  children: ReactNode;
};

export default function SectionCard({ title, description, action, children }: SectionCardProps) {
  return (
    <section className="rounded-3xl border border-zinc-200/10 bg-white/[0.04] p-6 shadow-sm shadow-white/5 transition hover:border-white/30 hover:bg-white/[0.07] dark:border-zinc-800/40">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-white">{title}</h2>
          {description ? (
            <p className="mt-1 text-sm text-zinc-300">{description}</p>
          ) : null}
        </div>
        {action ? <div className="flex-shrink-0">{action}</div> : null}
      </div>
      <div className="space-y-3 text-sm leading-relaxed text-zinc-200">{children}</div>
    </section>
  );
}
