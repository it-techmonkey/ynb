import Image from 'next/image';
import { Reveal, Stars } from '../ui';
import { RATING, REVIEWS_INTRO, TESTIMONIALS } from '@/data/content';

export default function Reviews() {
  return (
    <section id="reviews" className="night-glow text-white py-20 md:py-28 overflow-hidden">
      <div className="site-container">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <Reveal className="max-w-xl">
            <p className="eyebrow text-mint">Reviews</p>
            <h2 className="heading-display mt-4 text-[30px] md:text-[38px] lg:text-[44px]">{REVIEWS_INTRO.title}</h2>
          </Reveal>
          <Reveal delay={80} className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/5 p-4 pr-6 backdrop-blur self-start lg:self-auto">
            <span className="text-5xl font-semibold tracking-tight tabular-nums">{RATING.score}</span>
            <div>
              <Stars value={RATING.score} className="w-4.5 h-4.5" />
              <p className="mt-1 text-sm text-white/65">{RATING.label}</p>
            </div>
            <span className="ml-1 hidden sm:block rounded-xl bg-white px-2.5 py-1.5">
              <Image src="/img/review.png" alt="Trustpilot" width={120} height={60} className="w-20 h-auto object-contain" />
            </span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((r, i) => (
            <Reveal
              key={r.author}
              as="figure"
              delay={i * 90}
              className="relative flex flex-col rounded-3xl border border-white/10 bg-white/4 p-7 md:p-8 transition-colors hover:bg-white/7"
            >
              <span className="absolute right-7 top-4 text-[72px] leading-none font-semibold text-white/10 select-none" aria-hidden="true">
                “
              </span>
              <Stars className="w-4 h-4" />
              <blockquote className="mt-5 text-[15px] md:text-base leading-relaxed text-white/85 flex-1">“{r.text}”</blockquote>
              <figcaption className="mt-7 flex items-center gap-3 border-t border-white/10 pt-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-mint text-sm font-semibold text-ink">{r.author.charAt(0)}</span>
                <span className="text-sm font-semibold">{r.author}</span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
