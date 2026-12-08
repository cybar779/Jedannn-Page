/** WCAG contrast for the token pairs used as text and UI. */
function lin(c) {
  const channel = c / 255;
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
}
function lum(hex) {
  const h = hex.replace("#", "");
  const r = parseInt(h.slice(0, 2), 16);
  const g = parseInt(h.slice(2, 4), 16);
  const b = parseInt(h.slice(4, 6), 16);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}
function contrast(a, b) {
  const hi = Math.max(lum(a), lum(b));
  const lo = Math.min(lum(a), lum(b));
  return (hi + 0.05) / (lo + 0.05);
}

const themes = {
  light: {
    bg: "#f5f6fa",
    surface: "#ffffff",
    surface2: "#e7ebf5",
    text: "#121526",
    muted: "#3e455c",
    muted2: "#4a5168",
    accentText: "#1f3cc8",
    accentSolid: "#2440d4",
    accent2Text: "#5a38d4",
    success: "#0e7437",
    onAccent: "#ffffff",
  },
  dark: {
    bg: "#07080d",
    surface: "#0c0e15",
    surface2: "#141824",
    text: "#f4f6fb",
    muted: "#9aa3bb",
    muted2: "#949cb4",
    accentText: "#9bb4ff",
    accentSolid: "#3b5bff",
    accent2Text: "#c4b2ff",
    success: "#3ddc84",
    onAccent: "#ffffff",
  },
};

const textPairs = [
  ["text / bg", "text", "bg", 4.5],
  ["text / surface", "text", "surface", 4.5],
  ["muted / bg", "muted", "bg", 4.5],
  ["muted / surface", "muted", "surface", 4.5],
  ["muted-2 / bg", "muted2", "bg", 4.5],
  ["muted-2 / surface", "muted2", "surface", 4.5],
  ["muted-2 / surface-2", "muted2", "surface2", 4.5],
  ["accent-text / bg", "accentText", "bg", 4.5],
  ["accent-text / surface", "accentText", "surface", 4.5],
  ["accent-2-text / bg", "accent2Text", "bg", 4.5],
  ["success / bg", "success", "bg", 4.5],
  ["success / surface", "success", "surface", 4.5],
  ["on-accent / accent-solid", "onAccent", "accentSolid", 4.5],
];

const uiPairs = [
  ["accent-solid / bg", "accentSolid", "bg", 3],
  ["accent-solid / surface", "accentSolid", "surface", 3],
];

let failed = 0;
for (const [themeName, tokens] of Object.entries(themes)) {
  console.log(`\n${themeName}`);
  for (const [label, fg, bg, min] of [...textPairs, ...uiPairs]) {
    const ratio = contrast(tokens[fg], tokens[bg]);
    const ok = ratio + 0.005 >= min;
    if (!ok) failed += 1;
    console.log(`${ok ? "PASS" : "FAIL"} ${ratio.toFixed(2)}:1  ${label}  need ${min}:1`);
  }
}
if (failed) {
  console.error(`\n${failed} pairs failed`);
  process.exit(1);
}
console.log("\nAll token pairs pass.");
