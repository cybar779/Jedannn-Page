import { useEffect, useState } from "react";
import { Grid2x2, House, Mail, UserRound } from "lucide-react";
import { site } from "@/config/site";

const LINKS = [
  { href: "#home", id: "home", label: site.navigation.home, Icon: House },
  { href: "#projects", id: "projects", label: site.navigation.projects, Icon: Grid2x2 },
  { href: "#about", id: "about", label: site.navigation.about, Icon: UserRound },
  { href: "#contact", id: "contact", label: site.navigation.contact, Icon: Mail },
] as const;

export function MobileDock() {
  const [active, setActive] = useState<string>("home");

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

  return (
    <nav className="mobile-dock" aria-label={site.navigation.mainLabel}>
      {LINKS.map(({ href, id, label, Icon }) => (
        <a key={id} href={href} aria-current={active === id ? "location" : undefined}>
          <Icon aria-hidden="true" strokeWidth={1.8} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
