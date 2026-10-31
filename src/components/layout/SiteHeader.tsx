import { useEffect, useState } from "react";
import { useScroll } from "framer-motion";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/config/site";

const LINKS = [
  { href: "#home", id: "home", label: site.navigation.home },
  { href: "#projects", id: "projects", label: site.navigation.projects },
  { href: "#about", id: "about", label: site.navigation.about },
  { href: "#contact", id: "contact", label: site.navigation.contact },
] as const;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const unsubscribe = scrollY.on("change", (value) => setScrolled(value > 8));
    return () => unsubscribe();
  }, [scrollY]);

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
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.25, 0.5] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header" data-scrolled={scrolled ? "true" : "false"}>
      <ScrollProgress />
      <div className="site-header__inner">
        <a className="brand" href="#home" aria-label={site.navigation.homeLinkLabel}>
          <BrandMark />
        </a>
        <nav className="site-nav" aria-label={site.navigation.mainLabel}>
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={active === link.id ? "location" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
