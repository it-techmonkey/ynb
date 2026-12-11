import Image from 'next/image';
import { ButtonLink, Reveal, SectionHeading } from '../ui';
import { EASY_FIT, HOW_IT_WORKS } from '@/data/content';

/** Six install steps. Swipeable on mobile, a 3×2 grid on desktop. */
export default function Install({ id = 'how-it-works', ctaHref = '/shop' }: { id?: string; ctaHref?: string }) {
  return (
    <section id={id} className="bg-linen py-20 md:py-28 overflow-hidden">
      <div className="site-container">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <SectionHeading eyebrow="How it works" title={EASY_FIT.title} sub={EASY_FIT.body} className="max-w-2xl" />
          <Reveal className="shrink-0">
            <ButtonLink href={ctaHref} variant="outline" arrow>
              Shop now
            </ButtonLink>
          </Reveal>
        </div>

        <ol className="mt-12 -mx-5 px-5 md:mx-0 md:px-0 pb-2 flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 md:scroll-px-0 scrollbar-hide">
          {HOW_IT_WORKS.map((s, i) => (
            <Reveal as="li" key={s.image} delay={(i % 3) * 80} className="card card-hover flex flex-col shrink-0 w-[78%] sm:w-[46%] md:w-auto snap-start p-2.5">
              <div className="zoom-on-hover relative aspect-4/5 rounded-2xl overflow-hidden bg-linen">
                <Image
                  src={s.image}
                  alt={`Step ${i + 1}: ${s.title}`}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 80vw"
                  className="object-cover"
                />
                <span className="absolute left-3 top-3 flex h-9 min-w-9 items-center justify-center rounded-full bg-white/95 px-2.5 text-sm font-semibold tabular-nums text-primary shadow-sm backdrop-blur">
                  {i + 1}
                </span>
              </div>
              <div className="px-3.5 pt-5 pb-4">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">Step {i + 1} of {HOW_IT_WORKS.length}</p>
                <h3 className="mt-1.5 text-lg font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-1.5 text-[15px] text-muted leading-relaxed">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        <p className="md:hidden mt-4 text-center text-xs text-muted">Swipe to see all 6 steps</p>
      </div>
    </section>
  );
}
