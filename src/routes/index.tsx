import { createFileRoute } from "@tanstack/react-router";
import { absoluteUrl, getSiteUrl, site } from "@/config/site";
import { BackToTop } from "@/components/layout/BackToTop";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { MobileDock } from "@/components/layout/MobileDock";

const whatsappHref = site.contact.links.find((link) => link.label === "WhatsApp")?.href;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: getSiteUrl(),
      image: absoluteUrl("/banner.jpg"),
      sameAs: [site.socials.find((item) => item.type === "telegram")?.href].filter(Boolean),
      ...(whatsappHref
        ? {
            contactPoint: {
              "@type": "ContactPoint",
              url: whatsappHref,
              contactType: "inquiries",
              availableLanguage: ["Indonesian"],
            },
          }
        : {}),
    },
    {
      "@type": "WebSite",
      name: site.name,
      url: getSiteUrl(),
      description: site.description,
      inLanguage: "id",
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    links: [{ rel: "canonical", href: getSiteUrl() }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip-link" href="#content">
        {site.labels.skipToContent}
      </a>
      <SiteHeader />
      <main id="content" tabIndex={-1}>
        <Hero />
        <Projects />
        <About />
        <Contact />
      </main>
      <SiteFooter />
      <BackToTop />
      <MobileDock />
    </>
  );
}
