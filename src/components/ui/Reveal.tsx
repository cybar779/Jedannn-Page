import { m } from "framer-motion";
import type { ReactNode } from "react";
import { revealContainer, revealItem, revealViewport } from "@/lib/motion";

export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={`motion-reveal${className ? ` ${className}` : ""}`} variants={revealContainer} initial="hidden" whileInView="show" viewport={revealViewport}>
      {children}
    </m.div>
  );
}

export function RevealItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div className={`motion-reveal-item${className ? ` ${className}` : ""}`} variants={revealItem}>
      {children}
    </m.div>
  );
}
