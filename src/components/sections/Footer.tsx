"use client";

import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();
  const f = t.footer;

  return (
    <footer
      id="footer"
      className="border-t border-white/5 bg-background px-6 py-14 md:px-10 md:py-16"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground">
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(212,162,47,0.9)]"
              />
              Stark / Industries
            </div>
            <p className="max-w-[38ch] font-sans text-sm leading-relaxed text-zinc-400">
              {f.legal}
            </p>
          </div>

          {/* Suit archive: a record of past armours, not navigation, so it is a list rather than links. */}
          <section aria-labelledby="archive-title" className="flex flex-col gap-4">
            <h2 id="archive-title" className="font-sans text-sm font-medium text-zinc-300">
              {f.archiveTitle}
            </h2>
            <dl className="grid grid-cols-2 gap-x-10 gap-y-4 sm:grid-cols-3">
              {f.suits.map(([name, note]) => (
                <div key={name} className="flex flex-col gap-1">
                  <dt className="font-sans text-[13px] font-medium text-foreground">{name}</dt>
                  <dd className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                    {note}
                  </dd>
                </div>
              ))}
            </dl>
          </section>
        </div>

        <div className="flex flex-col gap-2 whitespace-pre-wrap border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:flex-row md:items-center md:justify-between">
          <span>{f.build}</span>
          <span>{f.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
