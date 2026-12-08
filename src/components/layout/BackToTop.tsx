import { useEffect, useState } from "react";
import { AnimatePresence, m, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";

export function BackToTop() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const unsub = scrollY.on("change", (value) => setVisible(value > 600));
    return () => unsub();
  }, [scrollY]);

  return (
    <AnimatePresence>
      {visible ? (
        <m.button
          key="back-to-top"
          type="button"
          className="back-to-top"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.25 }}
          onClick={() => {
            const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
          }}
        >
          <ArrowUp aria-hidden="true" strokeWidth={1.75} />
          <span className="sr-only">Kembali ke atas</span>
        </m.button>
      ) : null}
    </AnimatePresence>
  );
}
