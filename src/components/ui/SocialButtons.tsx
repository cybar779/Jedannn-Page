import { socialIcons } from "@/lib/social-icons";
import type { SocialLink } from "@/config/site";

export function SocialButtons({ socials }: { socials: readonly SocialLink[] }) {
  return (
    <div className="social-buttons" aria-label="Tautan sosial">
      {socials.map((social) => {
        const Icon = socialIcons[social.type];
        if (!social.href) {
          return (
            <span
              key={social.type}
              className="social-button is-disabled"
              role="group"
              aria-disabled="true"
              aria-label={`${social.label}, segera hadir`}
            >
              <Icon />
            </span>
          );
        }
        return (
          <a
            key={social.type}
            className="social-button"
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${social.label} (buka di tab baru)`}
          >
            <Icon />
          </a>
        );
      })}
    </div>
  );
}
