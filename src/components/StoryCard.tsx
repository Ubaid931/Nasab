"use client";

import React from "react";
import type { CardTheme, SurnameEntry } from "@/types/surname";
import { KOSHUR_SUBTITLES } from "@/lib/surnames";
import {
  ArchivalDivider,
  ChinarLeafIcon,
  CornerOrnament,
} from "@/components/Ornaments";

interface StoryCardProps {
  surname: SurnameEntry;
  theme: CardTheme;
}

export function StoryCard({ surname, theme }: StoryCardProps) {
  const isDark = theme.id !== "parchment";
  const labelColor = isDark ? theme.gold : theme.accent;
  const koshur = KOSHUR_SUBTITLES[surname.id];

  return (
    <article
      id="nasab-story-card"
      aria-label={`Nasab lineage card for ${surname.name}`}
      className="relative w-full max-w-[360px] sm:max-w-[390px] aspect-[9/16] rounded-[24px] overflow-hidden shadow-card transition-colors duration-300 select-none"
      style={{
        backgroundColor: theme.background,
        color: theme.ink,
      }}
    >
      {/* Subtle radial glow matching the Canvas export */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            theme.id === "parchment"
              ? "radial-gradient(circle at 50% 20%, rgba(197, 155, 39, 0.12), transparent 62%), radial-gradient(circle at 50% 96%, rgba(28, 25, 23, 0.05), transparent 55%)"
              : theme.id === "crimson"
                ? "radial-gradient(circle at 50% 20%, rgba(227, 190, 98, 0.16), transparent 60%), radial-gradient(circle at 50% 96%, rgba(0, 0, 0, 0.28), transparent 60%)"
                : "radial-gradient(circle at 50% 20%, rgba(223, 192, 104, 0.15), transparent 60%), radial-gradient(circle at 50% 96%, rgba(0, 0, 0, 0.28), transparent 60%)",
        }}
      />

      {/* Giant faint Chinar watermark */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <ChinarLeafIcon
          className="w-64 h-64 opacity-[0.04]"
          color={isDark ? theme.gold : theme.accent}
        />
      </div>

      {/* Subtle paper texture */}
      <div className="pointer-events-none absolute inset-0 paper-grain" />

      {/* Double archival hairline frame */}
      <div
        className="pointer-events-none absolute inset-3.5 rounded-[18px]"
        style={{ border: `1px solid ${theme.border}` }}
      />
      <div
        className="pointer-events-none absolute inset-5 rounded-[13px] opacity-55"
        style={{ border: `1px solid ${theme.border}` }}
      />

      {/* Inline SVG Kashmiri papier-mâché / Chinar corner ornaments */}
      <CornerOrnament
        color={theme.gold}
        accent={theme.accent}
        position="top-left"
        className="pointer-events-none absolute top-4 left-4 w-12 h-12"
      />
      <CornerOrnament
        color={theme.gold}
        accent={theme.accent}
        position="top-right"
        className="pointer-events-none absolute top-4 right-4 w-12 h-12"
      />
      <CornerOrnament
        color={theme.gold}
        accent={theme.accent}
        position="bottom-left"
        className="pointer-events-none absolute bottom-4 left-4 w-12 h-12"
      />
      <CornerOrnament
        color={theme.gold}
        accent={theme.accent}
        position="bottom-right"
        className="pointer-events-none absolute bottom-4 right-4 w-12 h-12"
      />

      {/* Inner card content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-between px-9 py-10 text-center">
        {/* Header eyebrow & title */}
        <div className="w-full pt-1">
          <p
            className="text-[9.5px] font-semibold tracking-[0.26em] uppercase"
            style={{ color: labelColor }}
          >
            NASAB · KASHMIRI LINEAGE
          </p>
          <p
            className="mt-1.5 text-[9px] font-medium tracking-[0.18em] uppercase opacity-80"
            style={{ color: theme.mutedInk }}
          >
            {surname.category}
          </p>

          <h2
            className="mt-3 font-serif font-semibold leading-[1.02] tracking-[-0.02em]"
            style={{
              fontSize: surname.name.length > 8 ? "2.65rem" : "3.25rem",
              color: theme.ink,
            }}
          >
            {surname.name}
          </h2>

          {koshur && (
            <p
              className="mt-1.5 font-serif italic text-[13px]"
              style={{ color: theme.mutedInk }}
            >
              {koshur}
            </p>
          )}

          <ArchivalDivider
            color={theme.gold}
            accent={theme.accent}
            className="mt-4"
          />
        </div>

        {/* Middle archival details */}
        <div className="w-full flex flex-col items-center gap-4 my-auto py-2">
          {/* Origin & Meaning */}
          <div className="w-full">
            <p
              className="text-[8.5px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: labelColor }}
            >
              Origin &amp; Meaning
            </p>
            <p
              className="mt-1.5 text-[12px] sm:text-[12.5px] leading-[1.52] font-normal"
              style={{ color: theme.ink }}
            >
              {surname.meaning}
            </p>
          </div>

          {/* Historical Lineage / Trade pill */}
          <div className="w-full flex flex-col items-center">
            <p
              className="text-[8.5px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: labelColor }}
            >
              Historical Lineage / Trade
            </p>
            <span
              className="mt-1.5 inline-block px-4 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.01em]"
              style={{
                backgroundColor: theme.pillBg,
                color: theme.pillText,
                border: `1px solid ${theme.border}`,
              }}
            >
              {surname.lineage}
            </span>
          </div>

          {/* Stronghold Districts */}
          <div className="w-full">
            <p
              className="text-[8.5px] font-semibold tracking-[0.22em] uppercase"
              style={{ color: labelColor }}
            >
              Stronghold Districts
            </p>
            <p
              className="mt-1.5 font-serif font-medium text-[12.5px] leading-snug"
              style={{ color: theme.ink }}
            >
              {surname.districts.join("  ·  ")}
            </p>
          </div>

          {/* Cultural / Historical Note */}
          <div
            className="w-full rounded-xl px-4 py-3"
            style={{
              backgroundColor: theme.surface,
              border: `1px solid ${theme.border}`,
            }}
          >
            <p
              className="text-[8px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: labelColor }}
            >
              Cultural &amp; Historical Note
            </p>
            <p
              className="mt-1 font-serif italic text-[11px] leading-[1.5]"
              style={{ color: theme.mutedInk }}
            >
              “{surname.historicalNote}”
            </p>
          </div>
        </div>

        {/* Footer watermark */}
        <div className="w-full pt-1">
          <div
            className="mx-auto mb-2.5 h-px w-36 opacity-65"
            style={{ backgroundColor: theme.border }}
          />
          <p
            className="font-serif font-semibold text-[13px] tracking-[0.04em]"
            style={{ color: theme.ink }}
          >
            nasab.in
          </p>
          <p
            className="mt-0.5 text-[8.5px] tracking-[0.06em]"
            style={{ color: theme.mutedInk }}
          >
            Trace your Kashmiri roots · Presented by [Sponsor]
          </p>
        </div>
      </div>
    </article>
  );
}
