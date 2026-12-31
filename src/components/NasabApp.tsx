"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Check,
  Download,
  Frame,
  Loader2,
  MessageCircle,
  Search,
  Sparkles,
  UserPlus,
  X,
} from "lucide-react";
import type { CardThemeId, SurnameEntry } from "@/types/surname";
import {
  CARD_THEMES,
  SURNAMES,
  findMatchedAlias,
  getPopularSurnames,
  getSurnameById,
  searchSurnames,
} from "@/lib/surnames";
import { downloadStoryCard } from "@/lib/exportStoryCard";
import { StoryCard } from "@/components/StoryCard";
import { ChinarLeafIcon } from "@/components/Ornaments";
import {
  MissingSurnameModal,
  PosterOrderModal,
  SponsorModal,
} from "@/components/Modals";

const THEME_LIST = [
  CARD_THEMES.parchment,
  CARD_THEMES.crimson,
  CARD_THEMES.pine,
];

export function NasabApp() {
  const popularSurnames = useMemo(() => getPopularSurnames(), []);
  const [selected, setSelected] = useState<SurnameEntry>(
    () => getSurnameById("dar") ?? SURNAMES[0]
  );
  const [themeId, setThemeId] = useState<CardThemeId>("parchment");
  const [query, setQuery] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const [downloading, setDownloading] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);

  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [missingModalOpen, setMissingModalOpen] = useState(false);
  const [sponsorModalOpen, setSponsorModalOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const cardSectionRef = useRef<HTMLElement>(null);

  const currentTheme = CARD_THEMES[themeId];

  const results = useMemo(() => searchSurnames(query), [query]);
  const hasQuery = query.trim().length > 0;

  // Hydrate surname from ?s= or #hash on client mount
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const params = new URLSearchParams(window.location.search);
        const slug = params.get("s") || window.location.hash.replace(/^#/, "");
        if (slug) {
          const match = getSurnameById(slug) || searchSurnames(slug)[0];
          if (match) setSelected(match);
        }
      } catch {
        // Ignore URL parsing errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Close autocomplete dropdown on outside click
  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  const selectSurname = (entry: SurnameEntry, shouldScroll = true) => {
    setSelected(entry);
    setQuery("");
    setDropdownOpen(false);
    setDownloaded(false);
    setDownloadError(null);

    try {
      const url = new URL(window.location.href);
      url.searchParams.set("s", entry.id);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history API limits
    }

    if (shouldScroll) {
      window.requestAnimationFrame(() => {
        cardSectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!dropdownOpen && (e.key === "ArrowDown" || e.key === "Enter")) {
      setDropdownOpen(true);
    }

    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (results[activeIndex]) {
        selectSurname(results[activeIndex], true);
      } else if (hasQuery) {
        setDropdownOpen(false);
        setMissingModalOpen(true);
      }
    } else if (e.key === "Escape") {
      setDropdownOpen(false);
    }
  };

  const handleDownload = async () => {
    setDownloading(true);
    setDownloadError(null);
    setDownloaded(false);
    try {
      await downloadStoryCard(selected, currentTheme);
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 3200);
    } catch {
      setDownloadError(
        "Could not generate PNG on this browser. Please try again or take a screenshot."
      );
    } finally {
      setDownloading(false);
    }
  };

  const handleWhatsAppShare = () => {
    const shareUrl = (() => {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set("s", selected.id);
        return url.toString();
      } catch {
        return "https://nasab.in";
      }
    })();

    const text = `Just traced the roots of my Kashmiri surname on Nasab — check yours here: ${shareUrl}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
  };

  const handleCheckFriend = () => {
    setQuery("");
    searchInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
    window.setTimeout(() => {
      searchInputRef.current?.focus();
    }, 350);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Centered Editorial Header */}
      <header className="w-full pt-8 pb-6 sm:pt-12 sm:pb-8 px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 text-crimson">
            <ChinarLeafIcon className="w-4 h-4" color="#8B1E24" />
            <span className="text-[11px] font-semibold tracking-[0.26em] uppercase text-charcoal-soft">
              Kashmiri Surname Archive
            </span>
            <ChinarLeafIcon className="w-4 h-4" color="#8B1E24" />
          </div>

          <h1 className="mt-3 font-serif text-5xl sm:text-6xl font-semibold tracking-[-0.025em] text-charcoal">
            Nasab
          </h1>

          <p className="mt-3 text-[15px] sm:text-base text-charcoal-soft leading-relaxed max-w-md mx-auto">
            Trace the lineage and roots behind your Kashmiri surname.
          </p>
        </div>
      </header>

      <main className="flex-1 px-4 sm:px-6 pb-16">
        {/* Search & Popular Surnames */}
        <section
          aria-label="Search Kashmiri surnames"
          className="max-w-lg mx-auto"
        >
          <div ref={searchBoxRef} className="relative">
            <div className="relative flex items-center">
              <Search
                className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-charcoal-soft absolute left-4 pointer-events-none"
                aria-hidden="true"
              />
              <input
                ref={searchInputRef}
                id="surname-search"
                type="text"
                role="combobox"
                autoComplete="off"
                value={query}
                onFocus={() => setDropdownOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                  setDropdownOpen(true);
                }}
                onKeyDown={handleSearchKeyDown}
                placeholder="Type your surname (e.g., Bhat, Butt, Dhar, Ganie)..."
                aria-label="Search Kashmiri surname"
                aria-autocomplete="list"
                aria-controls="surname-suggestions"
                aria-expanded={dropdownOpen && hasQuery}
                className="w-full rounded-2xl border border-border-warm bg-white/95 pl-11 pr-10 py-3.5 text-[15px] text-charcoal placeholder:text-charcoal-soft/65 shadow-soft focus:outline-none focus:ring-2 focus:ring-crimson/25 focus:border-crimson transition-all"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    searchInputRef.current?.focus();
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 p-1 rounded-full text-charcoal-soft hover:text-charcoal hover:bg-parchment-deep transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Instant Autocomplete Dropdown */}
            {dropdownOpen && hasQuery && (
              <div
                id="surname-suggestions"
                role="listbox"
                className="absolute left-0 right-0 mt-2 z-30 rounded-2xl border border-border-warm bg-white shadow-card overflow-hidden max-h-72 overflow-y-auto"
              >
                {results.length > 0 ? (
                  <ul>
                    {results.map((entry, idx) => {
                      const matchedAlias = findMatchedAlias(entry, query);
                      const isActive = idx === activeIndex;
                      return (
                        <li key={entry.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            onMouseEnter={() => setActiveIndex(idx)}
                            onClick={() => selectSurname(entry, true)}
                            className={`w-full text-left px-4 py-3 flex items-center justify-between gap-3 border-b border-border-warm/50 last:border-b-0 transition-colors ${
                              isActive
                                ? "bg-parchment-deep/85"
                                : "hover:bg-parchment/70"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-serif font-semibold text-[17px] text-charcoal">
                                  {entry.name}
                                </span>
                                {matchedAlias && (
                                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-gold/15 text-charcoal border border-gold/30">
                                    matches “{matchedAlias}”
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-charcoal-soft truncate mt-0.5">
                                {entry.lineage} · {entry.districts.slice(0, 2).join(", ")}
                              </p>
                            </div>
                            <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-crimson shrink-0">
                              View
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                ) : (
                  <div className="px-5 py-6 text-center">
                    <p className="font-serif text-lg font-medium text-charcoal">
                      No exact match for “{query.trim()}”
                    </p>
                    <p className="mt-1 text-xs text-charcoal-soft">
                      We currently archive {SURNAMES.length} Kashmiri surnames.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDropdownOpen(false);
                        setMissingModalOpen(true);
                      }}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-pine text-parchment px-4 py-2 text-xs font-semibold hover:bg-pine-deep transition-colors"
                    >
                      <UserPlus className="w-3.5 h-3.5" />
                      Add “{query.trim()}” to Nasab
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Subtle missing surname link */}
          <div className="mt-2.5 text-center">
            <button
              type="button"
              onClick={() => setMissingModalOpen(true)}
              className="text-xs text-charcoal-soft hover:text-crimson underline underline-offset-4 decoration-border-warm hover:decoration-crimson transition-colors"
            >
              Missing your surname? Submit it here
            </button>
          </div>

          {/* 8 Popular Surnames Pills */}
          <div className="mt-6">
            <p className="text-[10.5px] font-semibold tracking-[0.18em] uppercase text-charcoal-soft text-center mb-3">
              Popular Surnames
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {popularSurnames.map((entry) => {
                const isSelected = selected.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    id={`pill-${entry.id}`}
                    onClick={() => selectSurname(entry, false)}
                    className={`px-3.5 py-1.5 rounded-full text-sm font-medium border transition-all cursor-pointer ${
                      isSelected
                        ? "bg-crimson text-parchment border-crimson shadow-sm"
                        : "bg-white/80 text-charcoal border-border-warm hover:border-crimson/50 hover:text-crimson"
                    }`}
                  >
                    {entry.name}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Interactive 9:16 Card Preview + Theme Switcher */}
        <section
          ref={cardSectionRef}
          aria-label="Story card preview"
          className="mt-10 sm:mt-12 max-w-md mx-auto flex flex-col items-center scroll-mt-6"
        >
          {/* Theme Switcher */}
          <div
            role="radiogroup"
            aria-label="Choose Story card theme"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-parchment-deep/90 border border-border-warm mb-5"
          >
            {THEME_LIST.map((theme) => {
              const active = themeId === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  id={`theme-${theme.id}`}
                  onClick={() => setThemeId(theme.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-white text-charcoal shadow-sm"
                      : "text-charcoal-soft hover:text-charcoal"
                  }`}
                >
                  <span
                    className="w-3 h-3 rounded-full border border-charcoal/20 shrink-0"
                    style={{ backgroundColor: theme.swatch }}
                    aria-hidden="true"
                  />
                  <span>{theme.label}</span>
                </button>
              );
            })}
          </div>

          {/* 9:16 Card */}
          <StoryCard surname={selected} theme={currentTheme} />

          {/* Viral Sharing & Action Bar */}
          <div className="w-full max-w-[390px] mt-6 space-y-2.5">
            <button
              type="button"
              id="btn-download-card"
              onClick={handleDownload}
              disabled={downloading}
              className="w-full rounded-xl bg-charcoal text-parchment py-3.5 px-5 text-sm font-semibold hover:bg-crimson active:scale-[0.99] transition-all flex items-center justify-center gap-2 shadow-soft disabled:opacity-70 cursor-pointer"
            >
              {downloading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating 1080×1920 PNG…
                </>
              ) : downloaded ? (
                <>
                  <Check className="w-4 h-4 text-gold-soft" />
                  Saved to Your Device!
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  Download Story Card (PNG)
                </>
              )}
            </button>

            {downloadError && (
              <p className="text-xs text-crimson text-center px-2">
                {downloadError}
              </p>
            )}

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                id="btn-share-whatsapp"
                onClick={handleWhatsAppShare}
                className="rounded-xl bg-pine text-parchment py-3 px-3 text-xs sm:text-sm font-semibold hover:bg-pine-deep transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Share on WhatsApp</span>
              </button>

              <button
                type="button"
                id="btn-check-friend"
                onClick={handleCheckFriend}
                className="rounded-xl bg-white text-charcoal border border-border-warm py-3 px-3 text-xs sm:text-sm font-semibold hover:border-crimson/50 hover:text-crimson transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Search className="w-4 h-4 shrink-0" />
                <span>Check a Friend’s</span>
              </button>
            </div>
          </div>

          {/* HD Poster Upsell Card */}
          <div className="w-full max-w-[390px] mt-8 rounded-2xl border border-gold/45 bg-gradient-to-br from-white via-parchment to-parchment-deep p-5 shadow-soft">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-crimson/10 text-crimson flex items-center justify-center shrink-0">
                <Frame className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                  Heritage Keepsake Edition
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-charcoal leading-snug">
                  Print-Ready A3 Heritage Poster + 4K Wallpaper for your Nasab — ₹49
                </h3>
                <p className="mt-1.5 text-xs text-charcoal-soft leading-relaxed">
                  High-resolution archival framing PDF crafted for the{" "}
                  <span className="font-medium text-charcoal">
                    {selected.name}
                  </span>{" "}
                  lineage, plus 4K mobile wallpapers in all three themes.
                </p>
                <button
                  type="button"
                  id="btn-poster-upsell"
                  onClick={() => setPosterModalOpen(true)}
                  className="mt-3.5 inline-flex items-center gap-1.5 rounded-xl bg-crimson text-parchment px-4 py-2 text-xs font-semibold hover:bg-crimson-deep transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Order {selected.name} Edition — ₹49
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Editorial Footer */}
      <footer className="border-t border-border-warm/90 bg-parchment-deep/50 py-8 px-4 sm:px-6">
        <div className="max-w-lg mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-4 text-xs font-medium text-charcoal">
            <button
              type="button"
              onClick={() => setMissingModalOpen(true)}
              className="hover:text-crimson transition-colors cursor-pointer"
            >
              Submit a Surname
            </button>
            <span className="text-border-warm" aria-hidden="true">
              •
            </span>
            <button
              type="button"
              onClick={() => setSponsorModalOpen(true)}
              className="hover:text-crimson transition-colors cursor-pointer"
            >
              Sponsor Nasab
            </button>
          </div>

          <p className="text-[11.5px] leading-relaxed text-charcoal-soft max-w-md mx-auto">
            Historical note: Kashmiri surname origins, trades, and district ties
            draw from oral family histories, regional folklore, and archival
            records (including the Rajatarangini and valley gazetteers). Spellings
            and lineages often overlap across communities.
          </p>

          <p className="text-[11px] text-charcoal-soft/80">
            © {new Date().getFullYear()} Nasab · Made for Kashmiris everywhere
          </p>
        </div>
      </footer>

      {/* Modals */}
      <PosterOrderModal
        open={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
        surname={selected}
      />
      <MissingSurnameModal
        open={missingModalOpen}
        onClose={() => setMissingModalOpen(false)}
        initialQuery={hasQuery ? query.trim() : ""}
      />
      <SponsorModal
        open={sponsorModalOpen}
        onClose={() => setSponsorModalOpen(false)}
      />
    </div>
  );
}
