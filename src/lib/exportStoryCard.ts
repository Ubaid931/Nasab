import type { CardTheme, SurnameEntry } from "@/types/surname";
import { KOSHUR_SUBTITLES } from "@/lib/surnames";

const WIDTH = 1080;
const HEIGHT = 1920;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawSpacedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  centerX: number,
  y: number,
  tracking: number
) {
  const chars = Array.from(text);
  const widths = chars.map((c) => ctx.measureText(c).width);
  const totalWidth =
    widths.reduce((acc, w) => acc + w, 0) + tracking * (chars.length - 1);
  let cursor = centerX - totalWidth / 2;

  ctx.textAlign = "left";
  for (let i = 0; i < chars.length; i++) {
    ctx.fillText(chars[i], cursor, y);
    cursor += widths[i] + tracking;
  }
  ctx.textAlign = "center";
}

function drawCornerOrnament(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scaleX: number,
  scaleY: number,
  gold: string,
  accent: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scaleX, scaleY);

  // Outer angle
  ctx.strokeStyle = gold;
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.globalAlpha = 0.85;
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.lineTo(0, 18);
  ctx.arcTo(0, 0, 18, 0, 18);
  ctx.lineTo(120, 0);
  ctx.stroke();

  // Inner angle
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.5;
  ctx.beginPath();
  ctx.moveTo(16, 92);
  ctx.lineTo(16, 26);
  ctx.arcTo(16, 16, 26, 16, 10);
  ctx.lineTo(92, 16);
  ctx.stroke();

  // Chinar diamond bud
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = accent;
  ctx.beginPath();
  ctx.moveTo(30, 30);
  ctx.lineTo(48, 22);
  ctx.lineTo(40, 40);
  ctx.lineTo(30, 58);
  ctx.lineTo(28, 40);
  ctx.lineTo(22, 48);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = gold;
  ctx.beginPath();
  ctx.arc(30, 30, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Accent dots
  ctx.globalAlpha = 0.72;
  ctx.beginPath();
  ctx.arc(64, 16, 3.2, 0, Math.PI * 2);
  ctx.arc(16, 64, 3.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

function drawChinarLeaf(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  size: number,
  color: string,
  alpha = 1
) {
  ctx.save();
  ctx.translate(cx, cy);
  const s = size / 24;
  ctx.scale(s, s);
  ctx.translate(-12, -12);
  ctx.fillStyle = color;
  ctx.globalAlpha = alpha;

  const path = new Path2D(
    "M12 2.5C12.9 5.1 14.3 6.3 15.6 6.2C15.1 7.6 15.2 8.7 16.4 9.2C17.8 8.3 19.3 8.1 20.5 8.6C19.6 10.3 19.3 11.7 20 12.9C18.3 13 17.2 13.7 16.8 14.8C17.2 15.6 17.2 16.5 16.8 17.2C15.2 16.8 13.9 17 12.8 17.8L12.6 21.5H11.4L11.2 17.8C10.1 17 8.8 16.8 7.2 17.2C6.8 16.5 6.8 15.6 7.2 14.8C6.8 13.7 5.7 13 4 12.9C4.7 11.7 4.4 10.3 3.5 8.6C4.7 8.1 6.2 8.3 7.6 9.2C8.8 8.7 8.9 7.6 8.4 6.2C9.7 6.3 11.1 5.1 12 2.5Z"
  );
  ctx.fill(path);
  ctx.restore();
}

function drawSubtleGrain(
  ctx: CanvasRenderingContext2D,
  isDark: boolean
) {
  ctx.save();
  ctx.globalAlpha = isDark ? 0.032 : 0.025;
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * WIDTH;
    const y = Math.random() * HEIGHT;
    const r = Math.random() * 1.6 + 0.4;
    ctx.fillStyle = isDark ? "#FAF5EB" : "#1C1917";
    ctx.fillRect(x, y, r, r);
  }
  ctx.restore();
}

function getResolvedFonts() {
  if (typeof window === "undefined") {
    return {
      serif: 'Georgia, "Times New Roman", serif',
      sans: "system-ui, -apple-system, sans-serif",
    };
  }
  const rootStyle = getComputedStyle(document.documentElement);
  const serifVar = rootStyle.getPropertyValue("--font-playfair").trim();
  const sansVar = rootStyle.getPropertyValue("--font-jakarta").trim();

  return {
    serif: serifVar
      ? `${serifVar}, "Playfair Display", Georgia, serif`
      : '"Playfair Display", Georgia, serif',
    sans: sansVar
      ? `${sansVar}, "Plus Jakarta Sans", system-ui, sans-serif`
      : '"Plus Jakarta Sans", system-ui, sans-serif',
  };
}

export async function renderStoryCardBlob(
  surname: SurnameEntry,
  theme: CardTheme,
  sponsorName?: string
): Promise<Blob> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Could not initialize 2D canvas context.");
  }

  const fonts = getResolvedFonts();
  const isDark = theme.id !== "parchment";

  // 1. Base background
  ctx.fillStyle = theme.background;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // 2. Soft editorial vignette / glow
  const topGlow = ctx.createRadialGradient(
    WIDTH / 2,
    380,
    40,
    WIDTH / 2,
    380,
    820
  );
  if (theme.id === "parchment") {
    topGlow.addColorStop(0, "rgba(197, 155, 39, 0.11)");
    topGlow.addColorStop(1, "rgba(250, 247, 242, 0)");
  } else if (theme.id === "crimson") {
    topGlow.addColorStop(0, "rgba(227, 190, 98, 0.16)");
    topGlow.addColorStop(1, "rgba(110, 21, 26, 0)");
  } else {
    topGlow.addColorStop(0, "rgba(223, 192, 104, 0.15)");
    topGlow.addColorStop(1, "rgba(27, 51, 40, 0)");
  }
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  const bottomGlow = ctx.createRadialGradient(
    WIDTH / 2,
    HEIGHT - 220,
    60,
    WIDTH / 2,
    HEIGHT - 220,
    760
  );
  bottomGlow.addColorStop(
    0,
    isDark ? "rgba(0,0,0,0.28)" : "rgba(28, 25, 23, 0.055)"
  );
  bottomGlow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bottomGlow;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // 3. Subtle giant Chinar watermark in center background
  drawChinarLeaf(
    ctx,
    WIDTH / 2,
    HEIGHT * 0.5,
    620,
    isDark ? theme.gold : theme.accent,
    isDark ? 0.038 : 0.03
  );

  // 4. Subtle paper grain
  drawSubtleGrain(ctx, isDark);

  // 5. Archival double border frame
  const outer = 58;
  ctx.save();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 2.5;
  drawRoundedRect(ctx, outer, outer, WIDTH - outer * 2, HEIGHT - outer * 2, 28);
  ctx.stroke();

  const inner = 78;
  ctx.globalAlpha = 0.55;
  ctx.lineWidth = 1.5;
  drawRoundedRect(ctx, inner, inner, WIDTH - inner * 2, HEIGHT - inner * 2, 20);
  ctx.stroke();
  ctx.restore();

  // 6. Corner papier-mâché / Chinar ornaments
  const oPad = 68;
  drawCornerOrnament(ctx, oPad, oPad, 1, 1, theme.gold, theme.accent);
  drawCornerOrnament(ctx, WIDTH - oPad, oPad, -1, 1, theme.gold, theme.accent);
  drawCornerOrnament(ctx, oPad, HEIGHT - oPad, 1, -1, theme.gold, theme.accent);
  drawCornerOrnament(
    ctx,
    WIDTH - oPad,
    HEIGHT - oPad,
    -1,
    -1,
    theme.gold,
    theme.accent
  );

  // 7. Top eyebrow label
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = isDark ? theme.gold : theme.accent;
  ctx.font = `600 22px ${fonts.sans}`;
  drawSpacedText(ctx, "NASAB  ·  KASHMIRI LINEAGE", WIDTH / 2, 186, 6);

  // Category tag below eyebrow
  ctx.font = `500 20px ${fonts.sans}`;
  ctx.fillStyle = theme.mutedInk;
  drawSpacedText(
    ctx,
    surname.category.toUpperCase(),
    WIDTH / 2,
    240,
    4
  );

  // 8. Large editorial serif surname title
  const titleFontSize = surname.name.length > 8 ? 116 : 144;
  ctx.fillStyle = theme.ink;
  ctx.font = `600 ${titleFontSize}px ${fonts.serif}`;
  ctx.fillText(surname.name, WIDTH / 2, 392);

  // Romanized Koshur subtitle
  const koshur = KOSHUR_SUBTITLES[surname.id];
  if (koshur) {
    ctx.fillStyle = theme.mutedInk;
    ctx.font = `italic 400 34px ${fonts.serif}`;
    ctx.fillText(koshur, WIDTH / 2, 488);
  }

  // Ornamental divider
  const divY = 568;
  const lineGradL = ctx.createLinearGradient(250, divY, 495, divY);
  lineGradL.addColorStop(0, "transparent");
  lineGradL.addColorStop(1, theme.gold);
  ctx.strokeStyle = lineGradL;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(250, divY);
  ctx.lineTo(495, divY);
  ctx.stroke();

  const lineGradR = ctx.createLinearGradient(830, divY, 585, divY);
  lineGradR.addColorStop(0, "transparent");
  lineGradR.addColorStop(1, theme.gold);
  ctx.strokeStyle = lineGradR;
  ctx.beginPath();
  ctx.moveTo(830, divY);
  ctx.lineTo(585, divY);
  ctx.stroke();

  drawChinarLeaf(ctx, WIDTH / 2, divY, 36, theme.accent, 0.95);

  // 9. Origin & Meaning
  ctx.fillStyle = isDark ? theme.gold : theme.accent;
  ctx.font = `600 20px ${fonts.sans}`;
  drawSpacedText(ctx, "ORIGIN & MEANING", WIDTH / 2, 668, 5);

  ctx.fillStyle = theme.ink;
  ctx.font = `400 34px ${fonts.sans}`;
  const meaningLines = wrapText(ctx, surname.meaning, 800);
  let y = 736;
  for (const line of meaningLines.slice(0, 4)) {
    ctx.fillText(line, WIDTH / 2, y);
    y += 52;
  }

  // 10. Historical Lineage / Trade Pill
  y = Math.max(y + 42, 995);
  ctx.fillStyle = isDark ? theme.gold : theme.accent;
  ctx.font = `600 19px ${fonts.sans}`;
  drawSpacedText(ctx, "HISTORICAL LINEAGE / TRADE", WIDTH / 2, y, 4.5);

  y += 66;
  ctx.font = `600 30px ${fonts.sans}`;
  const pillTextWidth = ctx.measureText(surname.lineage).width;
  const pillW = Math.min(820, pillTextWidth + 84);
  const pillH = 74;
  ctx.fillStyle = theme.pillBg;
  drawRoundedRect(ctx, WIDTH / 2 - pillW / 2, y - pillH / 2, pillW, pillH, 37);
  ctx.fill();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.8;
  ctx.stroke();

  ctx.fillStyle = theme.pillText;
  ctx.fillText(surname.lineage, WIDTH / 2, y + 1);

  // 11. Stronghold Districts
  y += 108;
  ctx.fillStyle = isDark ? theme.gold : theme.accent;
  ctx.font = `600 19px ${fonts.sans}`;
  drawSpacedText(ctx, "STRONGHOLD DISTRICTS", WIDTH / 2, y, 4.5);

  y += 62;
  const districtsText = surname.districts.join("   ·   ");
  ctx.fillStyle = theme.ink;
  ctx.font = `500 31px ${fonts.serif}`;
  const districtLines = wrapText(ctx, districtsText, 820);
  for (const line of districtLines.slice(0, 2)) {
    ctx.fillText(line, WIDTH / 2, y);
    y += 46;
  }

  // 12. Cultural / Historical Note box
  y += 48;
  const noteBoxW = 832;
  ctx.font = `italic 400 29px ${fonts.serif}`;
  const noteLines = wrapText(ctx, `“${surname.historicalNote}”`, noteBoxW - 96);
  const clampedNoteLines = noteLines.slice(0, 5);
  const noteLineHeight = 46;
  const noteBoxH = 92 + clampedNoteLines.length * noteLineHeight;

  ctx.fillStyle = theme.surface;
  drawRoundedRect(ctx, WIDTH / 2 - noteBoxW / 2, y, noteBoxW, noteBoxH, 22);
  ctx.fill();
  ctx.strokeStyle = theme.border;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.fillStyle = isDark ? theme.gold : theme.accent;
  ctx.font = `600 18px ${fonts.sans}`;
  drawSpacedText(ctx, "CULTURAL & HISTORICAL NOTE", WIDTH / 2, y + 42, 4);

  ctx.fillStyle = theme.mutedInk;
  ctx.font = `italic 400 28px ${fonts.serif}`;
  let ny = y + 96;
  for (const line of clampedNoteLines) {
    ctx.fillText(line, WIDTH / 2, ny);
    ny += noteLineHeight;
  }

  // 13. Footer watermark & sponsor slot
  const footY = HEIGHT - 186;
  ctx.strokeStyle = theme.border;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(280, footY - 46);
  ctx.lineTo(800, footY - 46);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.fillStyle = theme.ink;
  ctx.font = `600 32px ${fonts.serif}`;
  ctx.fillText("nasab.in", WIDTH / 2, footY);

  ctx.fillStyle = theme.mutedInk;
  ctx.font = `400 21px ${fonts.sans}`;
  const sponsorLine = sponsorName?.trim()
    ? `Presented by ${sponsorName.trim()}`
    : "Trace your Kashmiri roots  ·  Presented by [Sponsor]";
  ctx.fillText(sponsorLine, WIDTH / 2, footY + 46);

  return new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Failed to export PNG image."));
      },
      "image/png",
      1
    );
  });
}

export async function downloadStoryCard(
  surname: SurnameEntry,
  theme: CardTheme
): Promise<void> {
  const blob = await renderStoryCardBlob(surname, theme);
  const filename = `nasab-${surname.id}-${theme.id}.png`;
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.rel = "noopener";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  // Give iOS/Android in-app browsers plenty of time before revoking
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
