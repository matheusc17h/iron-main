"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";
import { useI18n, type Lang } from "@/lib/i18n";

// Inline SVG flags: emoji flags render as plain letters ("US", "BR") on Windows.
function FlagUS() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className="h-full w-full">
      <rect width="60" height="40" fill="#fff" />
      {[0, 2, 4, 6, 8, 10, 12].map((i) => (
        <rect key={i} y={(i * 40) / 13} width="60" height={40 / 13} fill="#b22234" />
      ))}
      <rect width="26" height={(7 * 40) / 13} fill="#3c3b6e" />
    </svg>
  );
}

function FlagBR() {
  return (
    <svg viewBox="0 0 60 40" aria-hidden className="h-full w-full">
      <rect width="60" height="40" fill="#009c3b" />
      <polygon points="30,5 55,20 30,35 5,20" fill="#ffdf00" />
      <circle cx="30" cy="20" r="8.5" fill="#002776" />
      <path d="M21.8 18.2 Q30 15.6 38.4 21.6" stroke="#fff" strokeWidth="1.6" fill="none" />
    </svg>
  );
}

const LANGS: { code: Lang; Flag: () => React.JSX.Element; name: string }[] = [
  { code: "en", Flag: FlagUS, name: "English" },
  { code: "pt", Flag: FlagBR, name: "Português" },
];

function LanguageSwitch() {
  const { lang, setLang, t } = useI18n();
  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className="inline-flex h-11 items-center rounded-full border border-white/15 bg-white/[0.05] p-1 backdrop-blur-md md:h-9"
    >
      {LANGS.map((l) => {
        const active = lang === l.code;
        return (
          <button
            key={l.code}
            type="button"
            lang={l.code}
            aria-pressed={active}
            aria-label={l.name}
            title={l.name}
            onClick={() => setLang(l.code)}
            className="group flex h-full w-9 items-center justify-center rounded-full md:w-8"
          >
            <span
              className={`block h-5 w-5 overflow-hidden rounded-full transition-all duration-200 ${
                active
                  ? "opacity-100 ring-2 ring-accent ring-offset-2 ring-offset-black"
                  : "opacity-45 grayscale group-hover:opacity-90 group-hover:grayscale-0"
              }`}
            >
              <span className="block h-full w-[150%] -translate-x-[16%]">
                <l.Flag />
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

export function Navbar() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const links = [
    { href: "#systems", label: t.nav.systems },
    { href: "#footer", label: t.nav.archive },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 768 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-300 ${
        solid
          ? "border-b border-white/10 bg-black/60 backdrop-blur-2xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-8 md:py-5">
        <Link
          href="/"
          className="flex min-h-11 items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground sm:tracking-[0.32em]"
        >
          <span
            aria-hidden
            className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_12px_rgba(212,162,47,0.9)]"
          />
          <span>
            Stark<span className="max-[379px]:sr-only"> / Industries</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400 transition-colors hover:text-foreground"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitch />

          <a
            href="#systems"
            className="group hidden min-h-11 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:bg-white/[0.1] active:translate-y-[1px] sm:inline-flex md:min-h-0 md:py-2"
          >
            {t.nav.cta}
            <ArrowUpRight
              size={14}
              weight="bold"
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>

          <button
            type="button"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] backdrop-blur-md md:hidden"
          >
            <span
              aria-hidden
              className={`absolute h-px w-4 bg-foreground transition-transform duration-200 ${
                open ? "rotate-45" : "-translate-y-[3px]"
              }`}
            />
            <span
              aria-hidden
              className={`absolute h-px w-4 bg-foreground transition-transform duration-200 ${
                open ? "-rotate-45" : "translate-y-[3px]"
              }`}
            />
          </button>
        </div>
      </div>

      <nav
        id="mobile-menu"
        hidden={!open}
        className="border-t border-white/10 px-4 pb-4 sm:px-6 md:hidden"
      >
        {links.map((l) => (
          <a
            key={l.href}
            href={l.href}
            onClick={() => setOpen(false)}
            className="flex min-h-12 items-center justify-between border-b border-white/5 font-mono text-[12px] uppercase tracking-[0.24em] text-zinc-300 transition-colors hover:text-foreground"
          >
            {l.label}
            <ArrowUpRight size={14} weight="bold" className="text-accent" />
          </a>
        ))}
      </nav>
    </header>
  );
}
