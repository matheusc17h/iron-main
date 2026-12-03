"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";

export type Lang = "en" | "pt";

const STORAGE_KEY = "lang";

const en = {
  meta: {
    title: "Stark Industries — Mark LXXXV",
  },
  nav: {
    systems: "Systems",
    archive: "Archive",
    cta: "Diagnostics",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    language: "Language",
  },
  common: {
    scroll: "Scroll",
    decimal: ".",
  },
  hero: {
    badge: "MARK LXXXV // STARK INDUSTRIES // ONLINE",
    titleA: "I am",
    titleB: "Iron Man.",
    intro:
      "Mark LXXXV nanotech suit. Arc reactor calibrated. Scroll to run a full system diagnostic — J.A.R.V.I.S. is holding on the line.",
    protocol: "Protocol — Mk LXXXV",
    buildA: "Build",
    buildB: "with Devini",
    buildNote: "Interfaces & products, engineered like the Mark LXXXV.",
    telemetry: "Telemetry Link — Live",
    reactor: "Arc Reactor",
    diagnostic: "J.A.R.V.I.S. // DIAGNOSTIC",
    booting: "SUIT UP PROTOCOL // BOOTING",
    loading: "Loading Mark LXXXV",
  },
  dialogues: {
    d1: {
      quote: "Sometimes you gotta run before you can walk.",
      speaker: "Tony Stark",
      film: "IRON MAN — 2008",
    },
    d2: {
      quote: "Genius. Billionaire. Playboy. Philanthropist.",
      speaker: "Tony Stark",
      film: "THE AVENGERS — 2012",
    },
    d3: {
      quote: "Part of the journey is the end.",
      speaker: "Tony Stark",
      film: "AVENGERS: ENDGAME — 2019",
    },
  },
  cinematic: {
    badge: "TITAN II // FINAL FRAME",
    inevitableA: "I am",
    inevitableB: "Inevitable.",
    ironManA: "And I am",
    ironManB: "Iron Man.",
    intro:
      "Endgame — the snap heard across the universe. J.A.R.V.I.S. held the last frame so we could rebuild from it.",
    flightLog: "Flight Log — Archived",
    archive: "MARK III // ARCHIVE",
    playback: "J.A.R.V.I.S. // PLAYBACK",
    next: "Next — engage",
    openDiagnostics: "Open diagnostics",
    restoring: "FLIGHT LOG // RESTORING",
    rendering: "Rendering Mark III",
  },
  beats: {
    b1: {
      label: "01 — Ignition",
      quote: "Yeah, I can fly.",
      speaker: "Tony Stark",
      film: "IRON MAN — 2008",
    },
    b2: {
      label: "02 — Sync",
      quote: "The suit and I are one.",
      speaker: "Tony Stark",
      film: "IRON MAN 3 — 2013",
    },
    b3: {
      label: "03 — Aftermath",
      quote: "It's not about how much we lost. It's about how much we have left.",
      speaker: "Tony Stark",
      film: "AVENGERS: ENDGAME — 2019",
    },
  },
  systems: {
    badge: "J.A.R.V.I.S. // SYSTEMS NOMINAL",
    title: "“And I… am… Iron Man.”",
    body:
      "A snap heard around the universe. The Mark LXXXV was engineered in six hours and retired in seconds — its final moment, the reason any of us are still here. Every readout below is what J.A.R.V.I.S. logged in the last frame before the blast.",
    cta: "Suit archive",
    telemetry: [
      { label: "Suit Integrity", value: "99.2%", note: "Nanoparticle lattice" },
      { label: "Arc Output", value: "3.4 GJ/s", note: "Cold-fused, Vibranium core" },
      { label: "Flight Ceiling", value: "72.8 km", note: "Stratospheric assist" },
      { label: "Response Time", value: "0.018 s", note: "Neural link, J.A.R.V.I.S." },
    ],
  },
  footer: {
    legal:
      "© Stark Industries — 10880 Malibu Point, 90265. Registered trademark of the Office of Howard & Anthony E. Stark.",
    archiveTitle: "Suit archive",
    suits: [
      ["Mark I", "Cave, Afghanistan"],
      ["Mark III", "Monaco Circuit"],
      ["Mark VII", "Stark Tower"],
      ["Mark XLIV", "Hulkbuster"],
      ["Mark L", "Titan"],
      ["Mark LXXXV", "Endgame"],
    ] as [string, string][],
    build: "Build 2026.04.21  ·  Mark LXXXV  ·  J.A.R.V.I.S. Online",
    disclaimer: "Proof of concept — fan art, no commercial use",
  },
};

export type Copy = typeof en;

const pt: Copy = {
  meta: {
    title: "Stark Industries — Mark LXXXV",
  },
  nav: {
    systems: "Sistemas",
    archive: "Arquivo",
    cta: "Diagnóstico",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    language: "Idioma",
  },
  common: {
    scroll: "Role",
    decimal: ",",
  },
  hero: {
    badge: "MARK LXXXV // STARK INDUSTRIES // ON-LINE",
    titleA: "Eu sou o",
    titleB: "Homem de Ferro.",
    intro:
      "Traje nanotecnológico Mark LXXXV. Reator arc calibrado. Role a página para rodar um diagnóstico completo — o J.A.R.V.I.S. está na linha.",
    protocol: "Protocolo — Mk LXXXV",
    buildA: "Construa",
    buildB: "com Devini",
    buildNote: "Interfaces e produtos, projetados como o Mark LXXXV.",
    telemetry: "Telemetria — Ao vivo",
    reactor: "Reator Arc",
    diagnostic: "J.A.R.V.I.S. // DIAGNÓSTICO",
    booting: "PROTOCOLO DO TRAJE // INICIANDO",
    loading: "Carregando Mark LXXXV",
  },
  dialogues: {
    d1: {
      quote: "Às vezes você precisa correr antes de aprender a andar.",
      speaker: "Tony Stark",
      film: "HOMEM DE FERRO — 2008",
    },
    d2: {
      quote: "Gênio. Bilionário. Playboy. Filantropo.",
      speaker: "Tony Stark",
      film: "OS VINGADORES — 2012",
    },
    d3: {
      quote: "Parte da jornada é o fim.",
      speaker: "Tony Stark",
      film: "VINGADORES: ULTIMATO — 2019",
    },
  },
  cinematic: {
    badge: "TITÃ II // QUADRO FINAL",
    inevitableA: "Eu sou",
    inevitableB: "inevitável.",
    ironManA: "E eu sou o",
    ironManB: "Homem de Ferro.",
    intro:
      "Ultimato — o estalo ouvido em todo o universo. O J.A.R.V.I.S. guardou o último quadro para que pudéssemos reconstruir a partir dele.",
    flightLog: "Registro de voo — Arquivado",
    archive: "MARK III // ARQUIVO",
    playback: "J.A.R.V.I.S. // REPRODUÇÃO",
    next: "Próximo — ativar",
    openDiagnostics: "Abrir diagnóstico",
    restoring: "REGISTRO DE VOO // RESTAURANDO",
    rendering: "Renderizando Mark III",
  },
  beats: {
    b1: {
      label: "01 — Ignição",
      quote: "É, eu sei voar.",
      speaker: "Tony Stark",
      film: "HOMEM DE FERRO — 2008",
    },
    b2: {
      label: "02 — Sincronia",
      quote: "O traje e eu somos um só.",
      speaker: "Tony Stark",
      film: "HOMEM DE FERRO 3 — 2013",
    },
    b3: {
      label: "03 — Consequências",
      quote: "Não importa o quanto perdemos. Importa o quanto ainda nos resta.",
      speaker: "Tony Stark",
      film: "VINGADORES: ULTIMATO — 2019",
    },
  },
  systems: {
    badge: "J.A.R.V.I.S. // SISTEMAS NORMAIS",
    title: "“E eu… sou… o Homem de Ferro.”",
    body:
      "Um estalo ouvido em todo o universo. O Mark LXXXV foi projetado em seis horas e aposentado em segundos — seu último momento é o motivo de ainda estarmos aqui. Cada leitura abaixo é o que o J.A.R.V.I.S. registrou no último quadro antes da explosão.",
    cta: "Arquivo de trajes",
    telemetry: [
      { label: "Integridade do traje", value: "99,2%", note: "Malha de nanopartículas" },
      { label: "Potência do reator", value: "3,4 GJ/s", note: "Fusão a frio, núcleo de vibranium" },
      { label: "Teto de voo", value: "72,8 km", note: "Assistência estratosférica" },
      { label: "Tempo de resposta", value: "0,018 s", note: "Link neural, J.A.R.V.I.S." },
    ],
  },
  footer: {
    legal:
      "© Stark Industries — 10880 Malibu Point, 90265. Marca registrada do Escritório de Howard & Anthony E. Stark.",
    archiveTitle: "Arquivo de trajes",
    suits: [
      ["Mark I", "Caverna, Afeganistão"],
      ["Mark III", "Circuito de Mônaco"],
      ["Mark VII", "Torre Stark"],
      ["Mark XLIV", "Hulkbuster"],
      ["Mark L", "Titã"],
      ["Mark LXXXV", "Ultimato"],
    ],
    build: "Build 2026.04.21  ·  Mark LXXXV  ·  J.A.R.V.I.S. on-line",
    disclaimer: "Prova de conceito — fan art, sem uso comercial",
  },
};

const DICT: Record<Lang, Copy> = { en, pt };

type I18n = { lang: Lang; setLang: (l: Lang) => void; t: Copy };

const I18nContext = createContext<I18n>({ lang: "en", setLang: () => {}, t: en });

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  // Server render is always English; the saved/browser language is applied after mount.
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    let initial: Lang | null = null;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "pt") initial = saved;
    } catch {}
    if (!initial && navigator.language.toLowerCase().startsWith("pt")) initial = "pt";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser storage
    if (initial) setLangState(initial);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = DICT[lang].meta.title;
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {}
  }, []);

  return (
    <I18nContext.Provider value={{ lang, setLang, t: DICT[lang] }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}
