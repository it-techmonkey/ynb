import Image from 'next/image';
import { Reveal } from '../ui';
import { PROBLEM } from '@/data/content';

/** The problem: ordinary coverings leak light. */
export default function Problem() {
  return (
    <section className="night-glow text-white py-20 md:py-28 overflow-hidden">
      <div className="site-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          <Reveal className="max-w-lg">
            <p className="eyebrow text-mint">The problem</p>
            <h2 className="heading-display mt-4 text-[30px] md:text-[38px] lg:text-[44px]">{PROBLEM.title}</h2>
            <p className="mt-5 text-base md:text-[17px] text-white/65 leading-relaxed">{PROBLEM.body}</p>
            <ol className="mt-10 space-y-3">
              {PROBLEM.points.map((p, i) => (
                <li key={p.title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/3 p-4 md:p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-sm font-semibold tabular-nums text-mint">
                    0{i + 1}
                  </span>
                  <span>
                    <span className="block font-semibold">{p.title}</span>
                    <span className="mt-0.5 block text-[15px] text-white/60">{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal variant="zoom" className="relative">
            <div className="relative aspect-4/3 lg:aspect-5/6 rounded-3xl overflow-hidden ring-1 ring-white/10">
              <Image
                src="/img/eclipse/eclipseCore3.webp"
                alt="A man lying awake at night as streetlight shines through his blinds"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink/50 via-transparent to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
