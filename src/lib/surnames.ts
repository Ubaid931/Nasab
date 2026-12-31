import surnamesData from "@/data/surnames.json";
import type { CardTheme, CardThemeId, SurnameEntry } from "@/types/surname";

export const SURNAMES: SurnameEntry[] = surnamesData as SurnameEntry[];

export const POPULAR_SURNAME_IDS = [
  "dar",
  "bhat",
  "wani",
  "mir",
  "lone",
  "shah",
  "rather",
  "raina",
] as const;

export const CARD_THEMES: Record<CardThemeId, CardTheme> = {
  parchment: {
    id: "parchment",
    label: "Parchment",
    swatch: "#FAF7F2",
    background: "#FAF7F2",
    surface: "#F2ECE0",
    ink: "#1C1917",
    mutedInk: "#57534E",
    accent: "#8B1E24",
    gold: "#C59B27",
    border: "#D8C9AA",
    pillBg: "rgba(139, 30, 36, 0.08)",
    pillText: "#74181D",
  },
  crimson: {
    id: "crimson",
    label: "Chinar Crimson",
    swatch: "#8B1E24",
    background: "#6E151A",
    surface: "#581014",
    ink: "#FAF5EB",
    mutedInk: "#E8D5C4",
    accent: "#E3BE62",
    gold: "#D4AE4F",
    border: "rgba(212, 174, 79, 0.42)",
    pillBg: "rgba(250, 245, 235, 0.13)",
    pillText: "#FAF0D7",
  },
  pine: {
    id: "pine",
    label: "Pine Forest",
    swatch: "#1F3A2E",
    background: "#1B3328",
    surface: "#14271F",
    ink: "#FAF6EE",
    mutedInk: "#CFE0D6",
    accent: "#DFC068",
    gold: "#CFA94A",
    border: "rgba(207, 169, 74, 0.4)",
    pillBg: "rgba(250, 246, 238, 0.12)",
    pillText: "#F7EFDC",
  },
};

export const KOSHUR_SUBTITLES: Record<string, string> = {
  dar: "Koshur: Dār / ڈار",
  bhat: "Koshur: Bhaṭ / بٹ",
  wani: "Koshur: Wānī / وانی",
  mir: "Koshur: Mīr / میر",
  lone: "Koshur: Lōn / لون",
  shah: "Koshur: Shāh / شاہ",
  rather: "Koshur: Rāṭhar / راٹھر",
  sofi: "Koshur: Sūfī / صوفی",
  ganai: "Koshur: Gānāi / گنائی",
  sheikh: "Koshur: Shēkh / شیخ",
  malik: "Koshur: Mālik / ملک",
  khan: "Koshur: Khān / خان",
  tantray: "Koshur: Tantrē / تانترے",
  magray: "Koshur: Magrē / ماگرے",
  parray: "Koshur: Parē / پرے",
  reshi: "Koshur: Rēshī / ریشی",
  naik: "Koshur: Nāik / نائیک",
  baba: "Koshur: Bābā / بابا",
  qadri: "Koshur: Qādirī / قادری",
  zargar: "Koshur: Zargar / زرگر",
  ahanger: "Koshur: Āhangar / آہنگر",
  hajam: "Koshur: Ḥajām / حجام",
  pandit: "Koshur: Paṇḍit / پنڈت",
  raina: "Koshur: Rāinā / رینا",
  kaul: "Koshur: Kaul / کول",
  tickoo: "Koshur: Ṭīkū / ٹیکو",
  mattoo: "Koshur: Maṭṭū / مٹو",
  koul: "Koshur: Koul / کول",
  razdan: "Koshur: Rāzdān / رازدان",
  handoo: "Koshur: Haṇḍū / ہنڈو",
  dhar: "Koshur: Dhar / دھر",
  bakshi: "Koshur: Bakhshī / بخشی",
  geelani: "Koshur: Gīlānī / گیلانی",
  bukhari: "Koshur: Bukhārī / بخاری",
  peerzada: "Koshur: Pīrzāda / پیرزادہ",
};

export function getPopularSurnames(): SurnameEntry[] {
  return POPULAR_SURNAME_IDS.map((id) =>
    SURNAMES.find((entry) => entry.id === id)
  ).filter((entry): entry is SurnameEntry => Boolean(entry));
}

export function getSurnameById(id: string): SurnameEntry | undefined {
  return SURNAMES.find((s) => s.id.toLowerCase() === id.toLowerCase());
}

/**
 * Search surnames by canonical name or spelling alias.
 * Ranks exact name matches first, then exact alias matches, then prefix, then substring.
 */
export function searchSurnames(query: string): SurnameEntry[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored: { entry: SurnameEntry; score: number }[] = [];

  for (const entry of SURNAMES) {
    const name = entry.name.toLowerCase();
    const aliases = entry.aliases.map((a) => a.toLowerCase());

    let score = 0;
    if (name === q) score = 100;
    else if (aliases.includes(q)) score = 95;
    else if (name.startsWith(q)) score = 80;
    else if (aliases.some((a) => a.startsWith(q))) score = 70;
    else if (name.includes(q)) score = 50;
    else if (aliases.some((a) => a.includes(q))) score = 40;
    else if (entry.category.toLowerCase().includes(q)) score = 20;
    else if (entry.districts.some((d) => d.toLowerCase().includes(q))) score = 15;

    if (score > 0) {
      scored.push({ entry, score });
    }
  }

  return scored
    .sort((a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name))
    .map((item) => item.entry);
}

export function findMatchedAlias(entry: SurnameEntry, query: string): string | null {
  const q = query.trim().toLowerCase();
  if (!q) return null;
  if (entry.name.toLowerCase().includes(q)) return null;
  const match = entry.aliases.find((alias) =>
    alias.toLowerCase().includes(q)
  );
  return match ?? null;
}
