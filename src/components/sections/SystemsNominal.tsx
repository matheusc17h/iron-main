"use client";

import { ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const telemetry = [
  { label: "Suit Integrity", value: "99.2%", note: "Nanoparticle lattice" },
  { label: "Arc Output", value: "3.4 GJ/s", note: "Cold-fused, Vibranium core" },
  { label: "Flight Ceiling", value: "72.8 km", note: "Stratospheric assist" },
  { label: "Response Time", value: "0.018 s", note: "Neural link, J.A.R.V.I.S." },
];

export function SystemsNominal() {
  return (
    <section
      id="systems"
      className="relative border-t border-white/5 bg-background px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:grid md:grid-cols-[5fr_4fr] md:gap-20">
        <div className="flex flex-col gap-8">
          <EyebrowBadge className="self-start">J.A.R.V.I.S. // SYSTEMS NOMINAL</EyebrowBadge>
          <h2 className="max-w-[16ch] font-sans text-[clamp(2.25rem,5vw+0.5rem,4rem)] font-semibold leading-[0.98] tracking-tighter text-foreground">
            &ldquo;And I&hellip; am&hellip; Iron Man.&rdquo;
          </h2>
          <p className="max-w-[48ch] font-sans text-base leading-relaxed text-zinc-400 md:text-lg">
            A snap heard around the universe. The Mark LXXXV was engineered in
            six hours and retired in seconds &mdash; its final moment, the
            reason any of us are still here. Every readout below is what
            J.A.R.V.I.S. logged in the last frame before the blast.
          </p>
          <a
            href="#footer"
            className="group inline-flex min-h-11 items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-colors duration-200 hover:bg-white/[0.08] active:translate-y-[1px]"
          >
            Suit archive
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* The one orchestrated reveal on this section: readouts come in line by line. */}
        <AnimatedSection className="flex flex-col divide-y divide-white/8 border-t border-white/8 font-mono md:mt-3">
          {telemetry.map((row) => (
            <AnimatedItem key={row.label}>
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
