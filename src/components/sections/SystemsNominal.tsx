"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";
import { useI18n } from "@/lib/i18n";

export function SystemsNominal() {
  const { t } = useI18n();
  const s = t.systems;

  return (
    <section
      id="systems"
      className="relative border-t border-white/5 bg-background px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:grid md:grid-cols-[5fr_4fr] md:gap-20">
        <div className="flex flex-col gap-8">
          <EyebrowBadge className="self-start">{s.badge}</EyebrowBadge>
          <h2 className="max-w-[16ch] font-sans text-[clamp(2.25rem,5vw+0.5rem,4rem)] font-semibold leading-[0.98] tracking-tighter text-foreground">
            {s.title}
          </h2>
          <p className="max-w-[48ch] font-sans text-base leading-relaxed text-zinc-400 md:text-lg">
            {s.body}
          </p>
          <a
            href="#footer"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.08] active:translate-y-[1px]"
          >
            {s.cta}
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* The one orchestrated reveal on this section: readouts come in line by line. */}
        <AnimatedSection className="flex flex-col divide-y divide-white/8 border-t border-white/8 font-mono md:mt-3">
          {s.telemetry.map((row, i) => (
            <AnimatedItem key={i}>
              <div className="flex items-baseline justify-between gap-6 py-5">
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                    {row.label}
                  </span>
                  <span className="font-sans text-[13px] text-zinc-400">
                    {row.note}
                  </span>
                </div>
                <span className="shrink-0 text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl md:text-3xl">
                  {row.value}
                </span>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
