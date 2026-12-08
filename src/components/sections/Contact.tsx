import { ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { socialIcons } from "@/lib/social-icons";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const whatsapp =
  site.contact.links.find((link) => link.label === "WhatsApp") ??
  site.services.find((service) => service.title === "WhatsApp");
/* GitHub tidak ada di site.contact.links (ditangani terpisah via site.socials),
   jadi perbandingan itu redundan dan ditolak tsc (TS2367, sudah ada sebelum redesign). */
const otherContacts = site.contact.links.filter((link) => link.label !== "WhatsApp");
const whatsappService = site.services.find((service) => service.title === "WhatsApp");
const github = site.socials.find((social) => social.type === "github");
const digitalServices = site.services.find((service) => service.soon);
const activeChannelCount = new Set([
  ...site.contact.links.filter((link) => Boolean(link.href)).map((link) => link.label),
  ...site.socials.filter((social) => Boolean(social.href)).map((social) => social.label),
]).size;
const GithubIcon = socialIcons.github;

export function Contact() {
  return (
    <section id="contact" className="section contact-section" aria-labelledby="contact-title">
      <div className="shell">
        <SectionTitle
          title={site.navigation.contact}
          id="contact-title"
          meta={`${activeChannelCount} ${site.labels.activeChannels}`}
        />
        <div className="contact-layout">
          <div className="contact-copy">
            <p className="contact__intro">{site.contact.intro}</p>
            {whatsapp?.href ? (
              <a
                className="btn btn--primary contact__primary"
                href={whatsapp.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="contact__primary-copy">
                  <strong>{site.labels.whatsappCta}</strong>
                  {whatsappService?.description ? <small>{whatsappService.description}</small> : null}
                </span>
                <ArrowUpRight aria-hidden="true" strokeWidth={1.8} />
                <span className="sr-only"> ({site.labels.newTab})</span>
              </a>
            ) : null}
          </div>

          <Reveal className="contact-grid">
            {otherContacts.map((link) => {
              const social = site.socials.find((item) => item.label === link.label);
              const Icon = social ? socialIcons[social.type] : socialIcons.telegram;
              return (
                <RevealItem key={link.label}>
                  {link.href ? (
                    <a
                      className="contact-card"
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${link.label}, ${site.labels.newTab}`}
                    >
                      <span className="contact-card__icon" aria-hidden="true">
                        <Icon strokeWidth={1.8} />
                      </span>
                      <span className="contact-card__copy">
                        <strong>{link.label}</strong>
                        <small>{link.detail}</small>
                      </span>
                      <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
                    </a>
                  ) : (
                    <div className="contact-card is-disabled" aria-disabled="true">
                      <span className="contact-card__icon" aria-hidden="true">
                        <Icon strokeWidth={1.8} />
                      </span>
                      <span className="contact-card__copy">
                        <strong>{link.label}</strong>
                        <small>{site.labels.comingSoon}</small>
                      </span>
                    </div>
                  )}
                </RevealItem>
              );
            })}
            {github ? (
              <RevealItem>
                {github.href ? (
                  <a
                    className="contact-card"
                    href={github.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${github.label}, ${site.labels.newTab}`}
                  >
                    <span className="contact-card__icon" aria-hidden="true">
                      <GithubIcon strokeWidth={1.8} />
                    </span>
                    <span className="contact-card__copy">
                      <strong>{github.label}</strong>
                      <small>{github.href}</small>
                    </span>
                    <ArrowUpRight className="contact-card__arrow" aria-hidden="true" />
                  </a>
                ) : (
                  <div className="contact-card is-disabled" aria-disabled="true">
                    <span className="contact-card__icon" aria-hidden="true">
                      <GithubIcon strokeWidth={1.8} />
                    </span>
                    <span className="contact-card__copy">
                      <strong>{github.label}</strong>
                      <small>{site.labels.comingSoon}</small>
                    </span>
                  </div>
                )}
              </RevealItem>
            ) : null}
            {digitalServices ? (
              <RevealItem>
                <div className="contact-card contact-card--service is-disabled" aria-disabled="true">
                  <span className="contact-card__copy">
                    <strong>{digitalServices.title}</strong>
                    <small>{digitalServices.description}</small>
                  </span>
                  <span className="contact-card__status">{site.labels.comingSoon}</span>
                </div>
              </RevealItem>
            ) : null}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
