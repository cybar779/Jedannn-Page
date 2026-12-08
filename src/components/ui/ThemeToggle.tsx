import { useEffect, useState, type MouseEvent } from "react";
import { Moon, Sun } from "lucide-react";
import { persistTheme, type ThemeMode } from "@/lib/theme";

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { ready: Promise<void> };
};

export function ThemeToggle() {
  const [ready, setReady] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setReady(true);
  }, []);

  function onClick(event: MouseEvent<HTMLButtonElement>) {
    const currentlyDark = document.documentElement.classList.contains("dark");
    const nextMode: ThemeMode = currentlyDark ? "light" : "dark";
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const apply = () => setDark(persistTheme(nextMode));
    const doc = document as ViewTransitionDocument;

    if (reduced || typeof doc.startViewTransition !== "function") {
      if (!reduced) {
        document.documentElement.classList.add("theme-transition");
        window.setTimeout(() => document.documentElement.classList.remove("theme-transition"), 320);
      }
      apply();
      return;
    }

    const x = event.clientX;
    const y = event.clientY;
    const end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    const transition = doc.startViewTransition(() => {
      apply();
    });
    transition.ready
      .then(() => {
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`],
          },
          {
            duration: 480,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {});
  }

  const label = !ready ? "Ubah tema" : dark ? "Ganti ke tema terang" : "Ganti ke tema gelap";

  return (
    <button
      type="button"
      className="theme-toggle"
      role="switch"
      aria-checked={ready ? dark : false}
      aria-label={label}
      onClick={onClick}
    >
      <span className="theme-toggle__swap" data-ready={ready ? "true" : "false"} data-dark={dark ? "true" : "false"}>
        <Sun className="theme-toggle__sun" strokeWidth={1.75} />
        <Moon className="theme-toggle__moon" strokeWidth={1.75} />
      </span>
    </button>
  );
}
