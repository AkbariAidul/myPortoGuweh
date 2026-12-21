import { useSite } from '../context/site';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Stack() {
  const { t } = useSite();
  const stack = t.stack;

  return (
    <section id="stack" className="relative border-t border-rule bg-panel py-24 md:py-32">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <Reveal>
          <SectionHeading
            index={stack.index}
            label={stack.label}
            title={stack.title}
            description={stack.description}
          />
        </Reveal>

        <div className="mt-14 grid gap-px border border-rule bg-rule lg:grid-cols-3">
          {stack.groups.map((group, index) => (
            <Reveal key={group.label} delay={index * 0.07} className="bg-panel">
              <article className="flex h-full flex-col p-7 md:p-8">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="font-wide text-2xl font-bold tracking-tight">{group.label}</h3>
                  <span className="font-mono text-xs font-semibold text-accent">{group.number}</span>
                </div>

                <ul className="mt-6 flex-1 border-t border-rule">
                  {group.items.map((item, itemIndex) => (
                    <li
                      key={item}
                      className="flex items-center justify-between gap-4 border-b border-rule py-3 text-base font-medium text-ink/90"
                    >
                      <span>{item}</span>
                      <span className="font-mono text-[10px] text-mute">
                        {String(itemIndex + 1).padStart(2, '0')}
                      </span>
                    </li>
                  ))}
                </ul>

                <p className="pt-5 label text-mute">
                  {group.items.length} {stack.toolsLabel}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
