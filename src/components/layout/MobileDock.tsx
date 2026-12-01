import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { Grid2x2, House, Mail, UserRound } from "lucide-react";
import { site } from "@/config/site";

const LINKS = [
  { href: "#home", id: "home", label: site.navigation.home, Icon: House },
  { href: "#projects", id: "projects", label: site.navigation.projects, Icon: Grid2x2 },
  { href: "#about", id: "about", label: site.navigation.about, Icon: UserRound },
  { href: "#contact", id: "contact", label: site.navigation.contact, Icon: Mail },
] as const;

/** Tahan berapa lama sebelum mode geser aktif. Tap biasa (< ini) tetap jadi link. */
const LONG_PRESS_MS = 380;
/** Jari boleh bergeser sejauh ini saat menahan, sebelum dianggap bukan tap. */
const HOLD_SLOP_PX = 12;

type ItemBox = { left: number; width: number };

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function MobileDock() {
  const [active, setActive] = useState<string>("home");
  const [scrubbing, setScrubbing] = useState(false);
  /** Indeks yang sedang ditunjuk gelembung saat mode geser aktif. */
  const [scrubIndex, setScrubIndex] = useState(0);
  /** Posisi X jari (relatif terhadap dock) saat mode geser aktif. */
  const [pointerX, setPointerX] = useState<number | null>(null);
  /** Posisi tiap item, untuk menaruh indikator geser tepat di belakang item. */
  const [boxes, setBoxes] = useState<ItemBox[]>([]);

  const dockRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const startRef = useRef<{ x: number; y: number; pointerId: number } | null>(null);
  const suppressClickRef = useRef(false);
  const scrubIndexRef = useRef(0);
  const activeRef = useRef("home");

  const activeIndex = Math.max(
    0,
    LINKS.findIndex((link) => link.id === active),
  );

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  /* Active section mengikuti scroll, seperti sebelumnya. */
  useEffect(() => {
    const nodes = LINKS.map((link) => document.getElementById(link.id)).filter(
      (node): node is HTMLElement => node !== null,
    );
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  /* Ukur posisi item untuk indikator geser; ukur ulang saat dock berubah ukuran. */
  useEffect(() => {
    const dock = dockRef.current;
    if (!dock) return;
    const measure = () => {
      const items = Array.from(dock.querySelectorAll<HTMLElement>("a"));
      if (items.length !== LINKS.length) return;
      setBoxes(items.map((item) => ({ left: item.offsetLeft, width: item.offsetWidth })));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(dock);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  function clearTimer() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }

  function indexFromX(x: number): number {
    const dock = dockRef.current;
    if (!dock || boxes.length === 0) {
      return Math.min(LINKS.length - 1, Math.max(0, Math.floor((x / 200) * LINKS.length)));
    }
    // Item terdekat dari titik tengah gelembung.
    let best = 0;
    let bestDist = Number.POSITIVE_INFINITY;
    boxes.forEach((box, index) => {
      const dist = Math.abs(box.left + box.width / 2 - x);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    return best;
  }

  function goTo(index: number) {
    const link = LINKS[index];
    if (!link) return;
    setActive(link.id);
    const target = document.getElementById(link.id);
    if (target) {
      target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }
    // Samakan hash dengan anchor biasa, tanpa memicu lompatan scroll kedua.
    window.history.replaceState(null, "", link.href);
  }

  function enterScrubMode(x: number) {
    const index = indexFromX(x);
    scrubIndexRef.current = index;
    setScrubIndex(index);
    setPointerX(x);
    setScrubbing(true);
    if (navigator.vibrate) navigator.vibrate(12);
  }

  function handlePointerDown(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return;
    const dock = dockRef.current;
    if (!dock) return;
    const rect = dock.getBoundingClientRect();
    startRef.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId };
    clearTimer();
    timerRef.current = window.setTimeout(() => {
      enterScrubMode(event.clientX - rect.left);
      // Tangkap pointer supaya gerakan jari tetap terlacak walau keluar dock.
      try {
        dock.setPointerCapture(event.pointerId);
      } catch {
        /* pointer sudah lepas */
      }
    }, LONG_PRESS_MS);
  }

  function handlePointerMove(event: PointerEvent<HTMLElement>) {
    const dock = dockRef.current;
    if (!dock) return;
    const rect = dock.getBoundingClientRect();
    const x = event.clientX - rect.left;

    if (!scrubbing) {
      // Masih menahan tapi jari bergeser jauh: bukan tap, batalkan long-press.
      const start = startRef.current;
      if (start && (Math.abs(event.clientX - start.x) > HOLD_SLOP_PX || Math.abs(event.clientY - start.y) > HOLD_SLOP_PX)) {
        clearTimer();
      }
      return;
    }

    setPointerX(x);
    const index = indexFromX(x);
    if (index !== scrubIndexRef.current) {
      scrubIndexRef.current = index;
      setScrubIndex(index);
      if (navigator.vibrate) navigator.vibrate(8);
    }
  }

  function endScrub(cancelled: boolean) {
    clearTimer();
    startRef.current = null;
    if (!scrubbing) return;
    const index = scrubIndexRef.current;
    setScrubbing(false);
    setPointerX(null);
    // Klik yang lahir dari pointerup setelah geser harus ditahan, kalau tidak
    // link di bawah jari ikut terbuka.
    suppressClickRef.current = true;
    window.setTimeout(() => {
      suppressClickRef.current = false;
    }, 300);
    if (!cancelled) goTo(index);
  }

  function handleClickCapture(event: MouseEvent) {
    if (suppressClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  useEffect(() => clearTimer, []);

  const shownIndex = scrubbing ? scrubIndex : activeIndex;
  const shownBox = boxes[shownIndex];
  const dockWidth = dockRef.current?.getBoundingClientRect().width ?? 0;
  const bubbleWidth = shownBox?.width ?? 64;
  const bubbleLeft = scrubbing
    ? Math.min(Math.max((pointerX ?? 0) - bubbleWidth / 2, 6), Math.max(6, dockWidth - bubbleWidth - 6))
    : (shownBox?.left ?? 0);
  const bubbleCenter = bubbleLeft + bubbleWidth / 2;
  const floatLeft = Math.min(Math.max(bubbleCenter, 60), Math.max(60, dockWidth - 60));
  const ScrubIcon = LINKS[shownIndex].Icon;

  return (
    <nav
      ref={dockRef}
      className="mobile-dock"
      aria-label={site.navigation.mainLabel}
      data-scrubbing={scrubbing ? "true" : "false"}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={() => endScrub(false)}
      onPointerCancel={() => endScrub(true)}
      onClickCapture={handleClickCapture}
      onContextMenu={(event) => event.preventDefault()}
    >
      <span className="sr-only">Tahan dan geser untuk memilih halaman, lepas untuk membuka halaman itu.</span>

      {/* Gelembung glass yang melayang di atas dock saat mode geser aktif. */}
      {scrubbing && shownBox ? (
        <span
          className="mobile-dock__float-bubble"
          aria-hidden="true"
          style={{ left: floatLeft }}
        >
          <ScrubIcon strokeWidth={1.8} />
          <span>{LINKS[shownIndex].label}</span>
        </span>
      ) : null}

      {/* Indikator pill yang bergeser mengikuti item aktif / gelembung. */}
      {shownBox ? (
        <span
          className="mobile-dock__indicator"
          aria-hidden="true"
          style={{ left: bubbleLeft, width: bubbleWidth }}
        />
      ) : null}

      {LINKS.map(({ href, id, label, Icon }) => (
        <a key={id} href={href} aria-current={active === id ? "location" : undefined}>
          <Icon aria-hidden="true" strokeWidth={1.8} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
