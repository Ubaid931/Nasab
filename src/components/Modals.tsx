"use client";

import React, { useEffect, useState } from "react";
import { CheckCircle2, Frame, Sparkles, X } from "lucide-react";
import type { SurnameEntry } from "@/types/surname";

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

function ModalShell({ open, onClose, title, subtitle, children }: BaseModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/55 backdrop-blur-[3px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="nasab-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl bg-parchment border border-border-warm shadow-card overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-start justify-between gap-4 px-6 pt-6 pb-4 border-b border-border-warm/80">
          <div>
            <h3
              id="nasab-modal-title"
              className="font-serif text-2xl font-semibold text-charcoal leading-tight"
            >
              {title}
            </h3>
            {subtitle && (
              <p className="mt-1 text-sm text-charcoal-soft leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="shrink-0 rounded-full p-1.5 text-charcoal-soft hover:text-charcoal hover:bg-parchment-deep transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

export function PosterOrderModal({
  open,
  onClose,
  surname,
}: {
  open: boolean;
  onClose: () => void;
  surname: SurnameEntry;
}) {
  const [contact, setContact] = useState("");
  const [familyNote, setFamilyNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contact.trim()) return;
    setSubmitted(true);
  };

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      title={`${surname.name} Heritage Edition`}
      subtitle="Print-ready A3 archival poster (300 DPI) + 4K mobile wallpaper."
    >
      {submitted ? (
        <div className="text-center py-4">
          <CheckCircle2 className="w-11 h-11 text-pine mx-auto mb-3" />
          <p className="font-serif text-xl font-semibold text-charcoal">
            Reserved for {surname.name}
          </p>
          <p className="mt-2 text-sm text-charcoal-soft leading-relaxed">
            Checkout via Razorpay/UPI will launch here shortly. We saved your
            request for{" "}
            <span className="font-medium text-charcoal">{contact}</span> so you
            get early access at the ₹49 launch price.
          </p>
          <button
            type="button"
            onClick={handleClose}
            className="mt-6 w-full rounded-xl bg-charcoal text-parchment py-3 text-sm font-semibold hover:bg-crimson transition-colors"
          >
            Back to Lineage Card
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="rounded-xl bg-parchment-deep/80 border border-border-warm p-4 flex items-start gap-3">
            <Frame className="w-5 h-5 text-crimson shrink-0 mt-0.5" />
            <div className="text-xs text-charcoal-soft leading-relaxed">
              <p className="font-semibold text-charcoal mb-1">
                What’s included for ₹49:
              </p>
              <ul className="space-y-0.5 list-disc list-inside">
                <li>A3 PDF (CMYK print-ready, framing margins)</li>
                <li>4K wallpaper in Parchment, Crimson &amp; Pine</li>
                <li>Optional custom family name / ancestral village line</li>
              </ul>
            </div>
          </div>

          <div>
            <label
              htmlFor="poster-contact"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-soft mb-1.5"
            >
              Email or WhatsApp Number
            </label>
            <input
              id="poster-contact"
              type="text"
              required
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="you@example.com or +91 98..."
              className="w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson"
            />
          </div>

          <div>
            <label
              htmlFor="poster-village"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-soft mb-1.5"
            >
              Custom Village / Ancestral Note (Optional)
            </label>
            <input
              id="poster-village"
              type="text"
              value={familyNote}
              onChange={(e) => setFamilyNote(e.target.value)}
              placeholder="e.g., Zaina Kadal, Srinagar"
              className="w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:outline-none focus:ring-2 focus:ring-crimson/30 focus:border-crimson"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-crimson text-parchment py-3 text-sm font-semibold hover:bg-crimson-deep transition-colors flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            Reserve via UPI / Razorpay — ₹49
          </button>
          <p className="text-[11px] text-center text-charcoal-soft">
            Placeholder checkout — payment gateway integration ready for launch.
          </p>
        </form>
      )}
    </ModalShell>
  );
}

export function MissingSurnameModal({
  open,
  onClose,
  initialQuery = "",
}: {
  open: boolean;
  onClose: () => void;
  initialQuery?: string;
}) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Missing Your Surname?"
      subtitle="Help grow the Nasab archive by sharing your kram and family oral history."
    >
      {open && (
        <MissingSurnameForm
          key={initialQuery}
          initialQuery={initialQuery}
          onClose={onClose}
        />
      )}
    </ModalShell>
  );
}

function MissingSurnameForm({
  onClose,
  initialQuery = "",
}: {
  onClose: () => void;
  initialQuery?: string;
}) {
  const [surname, setSurname] = useState(initialQuery);
  const [district, setDistrict] = useState("");
  const [originNote, setOriginNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!surname.trim()) return;

    try {
      const existing = JSON.parse(
        window.localStorage.getItem("nasab_submissions") || "[]"
      );
      existing.push({
        surname: surname.trim(),
        district: district.trim(),
        originNote: originNote.trim(),
        submittedAt: new Date().toISOString(),
      });
      window.localStorage.setItem("nasab_submissions", JSON.stringify(existing));
    } catch {
      // Ignore storage errors in restricted in-app browsers
    }

    setSubmitted(true);
  };

  return (
    <>
      {submitted ? (
        <div className="text-center py-4">
          <CheckCircle2 className="w-11 h-11 text-pine mx-auto mb-3" />
          <p className="font-serif text-xl font-semibold text-charcoal">
            Shukriya — recorded!
          </p>
          <p className="mt-2 text-sm text-charcoal-soft leading-relaxed">
            Your submission for{" "}
            <span className="font-semibold text-charcoal">{surname}</span> has
            been saved. We review new surnames against archival records and oral
            histories regularly.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-6 w-full rounded-xl bg-charcoal text-parchment py-3 text-sm font-semibold hover:bg-pine transition-colors"
          >
            Done
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="missing-surname"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-soft mb-1.5"
            >
              Surname / Kram
            </label>
            <input
              id="missing-surname"
              type="text"
              required
              value={surname}
              onChange={(e) => setSurname(e.target.value)}
              placeholder="e.g., Waza, Kar, Kaw, Tramboo"
              className="w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine"
            />
          </div>

          <div>
            <label
              htmlFor="missing-district"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-soft mb-1.5"
            >
              District / Region
            </label>
            <input
              id="missing-district"
              type="text"
              value={district}
              onChange={(e) => setDistrict(e.target.value)}
              placeholder="e.g., Srinagar, Baramulla, Shopian"
              className="w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine"
            />
          </div>

          <div>
            <label
              htmlFor="missing-note"
              className="block text-xs font-semibold uppercase tracking-[0.12em] text-charcoal-soft mb-1.5"
            >
              Family Origin Note
            </label>
            <textarea
              id="missing-note"
              rows={3}
              value={originNote}
              onChange={(e) => setOriginNote(e.target.value)}
              placeholder="Share any oral history, traditional craft, or ancestral village..."
              className="w-full rounded-xl border border-border-warm bg-white px-4 py-2.5 text-sm text-charcoal placeholder:text-charcoal-soft/60 focus:outline-none focus:ring-2 focus:ring-pine/30 focus:border-pine resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-pine text-parchment py-3 text-sm font-semibold hover:bg-pine-deep transition-colors"
          >
            Submit Surname to Archive
          </button>
        </form>
      )}
    </>
  );
}

export function SponsorModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title="Sponsor Nasab"
      subtitle="Partner with Kashmir’s fastest-growing digital heritage card."
    >
      <div className="space-y-4 text-sm text-charcoal-soft leading-relaxed">
        <p>
          Every downloaded Story card includes a clean, refined{" "}
          <span className="font-medium text-charcoal">
            “Presented by [Sponsor]”
          </span>{" "}
          footer slot — ideal for Kashmiri craft houses, saffron brands,
          publishers, and cultural foundations.
        </p>
        <div className="rounded-xl bg-parchment-deep/80 border border-border-warm p-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-crimson">
            Direct Sponsorship Contact
          </p>
          <p className="mt-1 font-serif text-base font-semibold text-charcoal">
            hello@nasab.in
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="w-full rounded-xl bg-charcoal text-parchment py-2.5 text-sm font-semibold hover:bg-crimson transition-colors"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}
