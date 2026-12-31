"use client";

import React from "react";

interface CornerOrnamentProps {
  color: string;
  accent: string;
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

const ROTATIONS: Record<CornerOrnamentProps["position"], string> = {
  "top-left": "rotate(0)",
  "top-right": "scale(-1, 1)",
  "bottom-left": "scale(1, -1)",
  "bottom-right": "scale(-1, -1)",
};

/**
 * Lightweight inline SVG corner motif inspired by Kashmiri papier-mâché
 * scrollwork and Chinar leaf geometry.
 */
export function CornerOrnament({
  color,
  accent,
  position,
  className = "",
}: CornerOrnamentProps) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: ROTATIONS[position] }}
    >
      {/* Outer framing angle */}
      <path
        d="M2 52V10C2 5.58 5.58 2 10 2H52"
        stroke={color}
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Inner delicate angle */}
      <path
        d="M9 40V14C9 11.24 11.24 9 14 9H40"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Stylized Chinar bud & diamond petal */}
      <path
        d="M15 15L22 12L19 19L15 26L14 19L12 22L15 15Z"
        fill={accent}
        opacity="0.85"
      />
      <circle cx="15" cy="15" r="2" fill={color} />
      {/* Delicate paisley-inspired dots */}
      <circle cx="29" cy="9" r="1.4" fill={color} opacity="0.7" />
      <circle cx="9" cy="29" r="1.4" fill={color} opacity="0.7" />
      <path
        d="M24 2C24 6 20 8 16 8"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.5"
      />
      <path
        d="M2 24C6 24 8 20 8 16"
        stroke={color}
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/**
 * Refined single-color Chinar leaf glyph used in dividers and wordmark accents.
 */
export function ChinarLeafIcon({
  className = "w-4 h-4",
  color = "currentColor",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 2.5C12.9 5.1 14.3 6.3 15.6 6.2C15.1 7.6 15.2 8.7 16.4 9.2C17.8 8.3 19.3 8.1 20.5 8.6C19.6 10.3 19.3 11.7 20 12.9C18.3 13 17.2 13.7 16.8 14.8C17.2 15.6 17.2 16.5 16.8 17.2C15.2 16.8 13.9 17 12.8 17.8L12.6 21.5H11.4L11.2 17.8C10.1 17 8.8 16.8 7.2 17.2C6.8 16.5 6.8 15.6 7.2 14.8C6.8 13.7 5.7 13 4 12.9C4.7 11.7 4.4 10.3 3.5 8.6C4.7 8.1 6.2 8.3 7.6 9.2C8.8 8.7 8.9 7.6 8.4 6.2C9.7 6.3 11.1 5.1 12 2.5Z"
        fill={color}
      />
    </svg>
  );
}

/**
 * Editorial divider with double gold hairlines and central Chinar diamond.
 */
export function ArchivalDivider({
  color,
  accent,
  className = "",
}: {
  color: string;
  accent: string;
  className?: string;
}) {
  return (
    <div
      className={`flex items-center justify-center gap-3 w-full ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px flex-1 max-w-[96px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${color})`,
          opacity: 0.65,
        }}
      />
      <ChinarLeafIcon className="w-4 h-4 shrink-0" color={accent} />
      <span
        className="h-px flex-1 max-w-[96px]"
        style={{
          background: `linear-gradient(270deg, transparent, ${color})`,
          opacity: 0.65,
        }}
      />
    </div>
  );
}
