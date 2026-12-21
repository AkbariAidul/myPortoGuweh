import Reveal from './Reveal';
import SectionHeading from './SectionHeading';
import { shared } from '../data/content';
import { useSite } from '../context/site';

export default function About() {
  const { t } = useSite();
  const about = t.about;
  const edu = about.education;

  return (
    <section id="about" className="relative border-t border-rule py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading index={about.index} label={about.label} title={about.title} />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="space-y-5">
                <p className="text-xl leading-snug text-ink/90 md:text-2xl">{about.bio[0]}</p>
                <p className="max-w-2xl text-base leading-relaxed text-mute md:text-lg">{about.bio[1]}</p>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <dl className="mt-10 grid gap-px border border-rule bg-rule sm:grid-cols-2">
                {about.facts.map((fact) => (
                  <div key={fact.label} className="bg-paper p-5 md:p-6">
                    <dt className="label text-mute">{fact.label}</dt>
                    <dd className="mt-2 text-base font-medium leading-snug text-ink">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <Reveal delay={0.06}>
              <article className="border border-rule bg-panel">
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-32 shrink-0 items-center justify-center border border-rule bg-white p-2">
                      <img src={shared.educationImage} alt={edu.school} loading="lazy" className="max-h-full max-w-full object-contain" />
                    </span>
                    <div>
                      <p className="label text-mute">{about.educationLabel}</p>
                      <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-ink">{edu.school}</p>
                    </div>
                  </div>
                  <div className="mt-6 flex items-start justify-between gap-4">
                    <h3 className="font-wide text-2xl font-bold tracking-tight">{edu.degree}</h3>
                    <span className="shrink-0 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-accent-ink">
                      {edu.gpa}
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-mute">
                    {edu.period} · {edu.location}
                  </p>
                  <div className="mt-5 border-t border-rule pt-5">
                    <p className="label text-mute">{edu.coursesLabel}</p>
                    <ul className="mt-3 space-y-2">
                      {edu.courses.map((course) => (
                        <li key={course} className="flex items-center gap-3 text-sm text-ink/85">
                          <span className="h-1.5 w-1.5 shrink-0 bg-accent" />
                          {course}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="border border-rule p-6 md:p-7">
                <p className="label text-mute">{about.certsLabel}</p>
                <ul className="mt-3 divide-y divide-rule border-t border-rule">
                  {about.certifications.map((cert) => (
                    <li key={cert.name} className="flex items-start justify-between gap-5 py-3.5">
                      <span className="text-sm font-medium leading-snug text-ink/90">{cert.name}</span>
                      <span className="shrink-0 text-right font-mono text-[10px] uppercase leading-relaxed tracking-wider text-mute">
                        {cert.issuer}
                        <br />
                        {cert.year}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
