import { BadgeCheck } from "lucide-react";
import { site } from "@/config/site";
import { CountUp } from "@/components/ui/CountUp";
import { TypingText } from "@/components/ui/TypingText";

const whatsappHref = site.contact.links.find((link) => link.label === "WhatsApp")?.href;

export function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="shell hero__grid">
        <div className="hero__visual">
          <div className="hero__stage">
            <div className="hero__clip">
              <img
                className="hero__photo"
                src="/banner.jpg"
                alt={site.hero.bannerAlt}
                width={1536}
                height={864}
                sizes="(min-width: 1024px) 560px, 100vw"
                fetchPriority="high"
                decoding="async"
              />
              <span className="hero__shade" aria-hidden="true" />
              <div className="hero__chips" role="group" aria-label={site.hero.statsLabel}>
                {site.stats.map((stat) => (
                  <p className="glass-chip" key={stat.label}>
                    <CountUp value={stat.value} />
                    <span>{stat.label}</span>
                  </p>
                ))}
              </div>
              <span className="hero__avatar" aria-hidden="true">
                <img src="/avatar.png" alt="" width={64} height={64} decoding="async" />
              </span>
            </div>
          </div>
        </div>

        <div className="hero__copy">
          <p className="hero__eyebrow">{site.hero.eyebrow}</p>
          <p className="hero__badge">{site.hero.badge}</p>
          <h1 id="hero-title">
            <span className="hero__name">
              {site.name}
              {site.verified ? (
                <BadgeCheck
                  className="verified-badge"
                  aria-label={site.labels.verified}
                  strokeWidth={1.75}
                />
              ) : null}
            </span>
          </h1>
          <p className="hero__role">{site.role}</p>
          <TypingText prefix={site.typing.prefix} words={site.typing.words} />
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">
              {site.labels.projectsCta}
            </a>
            {whatsappHref ? (
              <a
                className="btn btn--ghost"
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                {site.labels.whatsappCta}
                <span className="sr-only"> ({site.labels.newTab})</span>
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
