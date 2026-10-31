import { Code2, Compass, Sparkles } from "lucide-react";
import { site } from "@/config/site";
import { Reveal, RevealItem } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";

const FOCUS_ICONS = [Code2, Sparkles, Compass];

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="shell about">
        <SectionTitle title="About" id="about-title" />
        <Reveal className="about__grid">
          <RevealItem>
            <p className="about__bio">{site.about.bio}</p>
          </RevealItem>
          <RevealItem>
            <div className="about__focus">
              <p className="about__label">{site.labels.focus}</p>
              <ul className="focus-list">
                {site.about.skills.map((skill, index) => {
                  const Icon = FOCUS_ICONS[index % FOCUS_ICONS.length];
                  return (
                    <li key={skill}>
                      <span className="focus-list__icon" aria-hidden="true">
                        <Icon strokeWidth={1.8} />
                      </span>
                      <span>{skill}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  );
}
