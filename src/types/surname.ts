export type SurnameCategory =
  | "Administrative"
  | "Craft & Trade"
  | "Scholarly & Spiritual"
  | "Agrarian & Land"
  | "Tribal & Regional";

export interface SurnameEntry {
  id: string;
  name: string;
  aliases: string[];
  meaning: string;
  lineage: string;
  districts: string[];
  historicalNote: string;
  category: SurnameCategory;
}

export type CardThemeId = "parchment" | "crimson" | "pine";

export interface CardTheme {
  id: CardThemeId;
  label: string;
  swatch: string;
  background: string;
  surface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  gold: string;
  border: string;
  pillBg: string;
  pillText: string;
}
