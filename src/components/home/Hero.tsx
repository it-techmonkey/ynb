import Link from 'next/link';
import type { CSSProperties } from 'react';
import RoomSlider from '../sections/RoomSlider';
import { ButtonLink, Icon, Stars } from '../ui';
import { HERO, RATING, VALUE_PROPS } from '@/data/content';

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/** Splits "Total darkness, whenever you need it" so the second half takes the accent colour. */
function Title({ text }: { text: string }) {
  const i = text.indexOf(',');
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i + 1)} <em>{text.slice(i + 1).trim()}</em>
    </>
  );
}

/** Rating first, a short promise, two clear actions. No price on the homepage. */
export default function Hero() {
  return (
    <section className="day-glow relative overflow-hidden">
      <div className="site-container grid gap-12 lg:gap-16 pt-12 pb-16 md:pt-16 md:pb-24 lg:py-24 lg:grid-cols-[1.05fr_1fr] items-center">
        <div className="max-w-xl">
          <Link
            href="#reviews"
            className="animate-fade-up inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-2.5 pr-4 text-sm text-muted shadow-[0_0_0_1px_rgb(18_26_23/0.06),0_6px_16px_-10px_rgb(18_26_23/0.25)] transition-colors hover:text-foreground"
            style={d(0)}
          >
            <Stars value={RATING.score} className="w-4 h-4" />
            <span>
              <span className="font-semibold text-foreground">{RATING.score}/5</span> · {RATING.label}
            </span>
          </Link>
          <h1
            className="animate-fade-up heading-display mt-6 text-[40px] sm:text-[52px] lg:text-[56px] xl:text-[64px] leading-[1.04] text-foreground"
            style={d(70)}
          >
            <Title text={HERO.title} />
          </h1>
          <p className="animate-fade-up mt-6 text-lg md:text-xl text-muted leading-relaxed max-w-lg" style={d(140)}>
            {HERO.body}
          </p>
          <div className="animate-fade-up mt-9 flex flex-col sm:flex-row gap-3" style={d(210)}>
            <ButtonLink href="/shop" className="sm:px-9" arrow>
              Shop now
            </ButtonLink>
            <ButtonLink href="/how-to-measure" variant="outline" className="sm:px-9">
              <Icon name="ruler" className="w-4 h-4 text-primary" />
              How to measure
            </ButtonLink>
          </div>
          <ul className="animate-fade-up mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground/80" style={d(280)}>
            {VALUE_PROPS.slice(0, 3).map((v) => (
              <li key={v.title} className="flex items-center gap-2">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                  <Icon name="check" className="w-3 h-3" strokeWidth={3} />
                </span>
                {v.title}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-in relative w-full max-w-[600px] mx-auto lg:ml-auto lg:mr-0" style={d(120)}>
          <div className="card p-3 sm:p-4 pb-4">
            <RoomSlider />
          </div>
          {/* Floating promises, kept off the draggable photo */}
          <div className="pointer-events-none absolute -left-3 top-8 hidden sm:flex items-center gap-3 rounded-2xl bg-white/95 py-3 pl-3 pr-5 shadow-[0_16px_40px_-16px_rgb(18_26_23/0.35)] ring-1 ring-black/5 backdrop-blur lg:-left-10">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-mint">
              <Icon name="moon" className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight">{VALUE_PROPS[0].title}</span>
              <span className="block text-xs text-muted">{VALUE_PROPS[0].body}</span>
            </span>
          </div>
          <div className="pointer-events-none absolute -right-3 top-[58%] hidden sm:flex items-center gap-3 rounded-2xl bg-white/95 py-3 pl-3 pr-5 shadow-[0_16px_40px_-16px_rgb(18_26_23/0.35)] ring-1 ring-black/5 backdrop-blur lg:-right-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
              <Icon name="tool" className="w-5 h-5" />
            </span>
            <span>
              <span className="block text-sm font-semibold leading-tight">{VALUE_PROPS[1].title}</span>
              <span className="block text-xs text-muted">{VALUE_PROPS[1].body}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
