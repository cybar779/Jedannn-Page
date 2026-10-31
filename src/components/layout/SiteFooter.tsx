import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/config/site";
import { socialIcons } from "@/lib/social-icons";

const footerSocials = site.socials.filter((social) => Boolean(social.href));

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__inner">
        <div className="site-footer__brand">
          <a className="brand" href="#home" aria-label={site.navigation.homeLinkLabel}>
            <BrandMark />
          </a>
          <span className="site-footer__credit">
            {site.footerLabel} {site.name.toUpperCase()}
          </span>
        </div>
        <nav className="site-footer__nav" aria-label={site.navigation.footerLabel}>
          <a href="#projects">{site.navigation.projects}</a>
          <a href="#about">{site.navigation.about}</a>
          <a href="#contact">{site.navigation.contact}</a>
        </nav>
        <div className="site-footer__socials" aria-label={site.labels.socialLinks}>
          {footerSocials.map((social) => {
            const Icon = socialIcons[social.type];
            return (
              <a
                key={social.type}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${social.label} (${site.labels.newTab})`}
              >
                <Icon aria-hidden="true" strokeWidth={1.8} />
              </a>
            );
          })}
        </div>
        <p className="site-footer__powered">{site.hero.poweredBy}</p>
      </div>
    </footer>
  );
}
