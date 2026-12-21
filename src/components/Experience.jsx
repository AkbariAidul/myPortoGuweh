import { ArrowUpRight } from 'lucide-react';
import { experience } from '../data/content';
import { useSite } from '../context/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  const { lang, t } = useSite();
  const section = t.experience;

  return (
    <section id="experience" className="relative border-t border-rule bg-panel py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            index={section.index}
            label={section.label}
            title={section.title}
            description={section.description}
          />
        </Reveal>

        <div className="mt-14 border-t border-rule">
          {experience.map((job, index) => {
            const tx = job.text[lang];
            return (
              <Reveal key={job.id} delay={index * 0.04}>
                <article className="grid gap-6 border-b border-rule py-10 md:grid-cols-12 md:gap-8 md:py-12">
                  <div className="md:col-span-3">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-accent">
                      {job.period}
                    </p>
                    <p className="mt-2 font-mono text-[11px] leading-relaxed text-mute">{tx.location}</p>
                    <span className="mt-4 inline-block border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mute">
                      {job.type[lang]}
                    </span>
                  </div>

                  <div className={job.photo ? 'md:col-span-6' : 'md:col-span-9'}>
                    <h3 className="font-wide text-2xl font-bold tracking-tight md:text-4xl">{tx.role}</h3>
                    <p className="mt-1.5 text-base text-mute md:text-lg">
                      {job.link ? (
                        <a
                          href={job.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
                        >
                          {tx.company}
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      ) : (
                        tx.company
                      )}
                    </p>

                    <p className="mt-5 max-w-2xl leading-relaxed text-ink/80">{tx.description}</p>

                    <ul className="mt-5 space-y-2.5">
                      {tx.points.map((point) => (
                        <li key={point} className="flex gap-3 text-sm leading-relaxed text-mute md:text-base">
                          <span className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-accent" />
                          {point}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {tx.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-rule px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-mute"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {job.photo && (
                    <div className="md:col-span-3">
                      <figure className="border border-rule bg-paper p-2">
                        <div className="aspect-[4/5] overflow-hidden bg-rule">
                          <img
                            src={job.photo}
                            alt={`${tx.role} — ${tx.company}`}
                            loading="lazy"
                            className="h-full w-full object-cover object-top"
                          />
                        </div>
                        <figcaption className="px-0.5 pt-2 font-mono text-[9px] uppercase leading-tight tracking-[0.12em] text-mute">
                          {tx.company}
                        </figcaption>
                      </figure>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-20">
          <Reveal>
            <p className="label text-mute">{section.recognitionLabel}</p>
          </Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {section.achievements.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <article className="group h-full border border-rule bg-paper p-7 transition-colors hover:border-accent md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-accent">
                      {item.year}
                    </span>
                    <span className="font-wide text-5xl font-bold leading-none text-rule transition-colors group-hover:text-accent">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 max-w-md font-wide text-2xl font-bold leading-tight tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-mute">
                    {item.event}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-mute md:text-base">{item.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
