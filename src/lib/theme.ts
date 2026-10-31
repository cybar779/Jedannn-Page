export const THEME_STORAGE_KEY = "jedannn-theme";

export type ThemeMode = "light" | "dark" | "system";

export const THEME_BOOT_SCRIPT = `(function(){try{var k="${THEME_STORAGE_KEY}";var s=localStorage.getItem(k);var mode=s==="light"||s==="dark"||s==="system"?s:"system";var dark=mode==="dark"||(mode!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(dark?"dark":"light");r.style.colorScheme=dark?"dark":"light";r.dataset.themeMode=mode;}catch(e){}})();`;

export const THEME_COLOR_SCRIPT = `(function(){try{var bg=getComputedStyle(document.documentElement).getPropertyValue("--bg").trim();if(!bg)return;var nodes=document.querySelectorAll('meta[name="theme-color"]');for(var i=1;i<nodes.length;i++)nodes[i].parentNode.removeChild(nodes[i]);var m=nodes[0];if(!m){m=document.createElement("meta");m.setAttribute("name","theme-color");document.head.appendChild(m);}m.setAttribute("content",bg);}catch(e){}})();`;

export function readThemeMode(): ThemeMode {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    if (value === "light" || value === "dark" || value === "system") return value;
  } catch {
    /* storage unavailable */
  }
  return "system";
}

export function resolveDark(mode: ThemeMode): boolean {
  if (mode === "dark") return true;
  if (mode === "light") return false;
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export function applyTheme(mode: ThemeMode): boolean {
  const dark = resolveDark(mode);
  const root = document.documentElement;
  root.classList.toggle("dark", dark);
  root.classList.toggle("light", !dark);
  root.style.colorScheme = dark ? "dark" : "light";
  root.dataset.themeMode = mode;
  const bg = getComputedStyle(root).getPropertyValue("--bg").trim();
  const metas = document.querySelectorAll('meta[name="theme-color"]');
  metas.forEach((node, index) => {
    if (index > 0) node.remove();
  });
  const meta = metas[0] ?? document.createElement("meta");
  if (!meta.parentNode) {
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  if (bg) meta.setAttribute("content", bg);
  return dark;
}

export function persistTheme(mode: ThemeMode): boolean {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, mode);
  } catch {
    /* storage unavailable */
  }
  return applyTheme(mode);
}
