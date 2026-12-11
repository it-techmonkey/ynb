import Image from 'next/image';
import { ButtonLink, Icon, Reveal } from '../ui';
import { VALUE_PROPS } from '@/data/content';

/** Closing call to action: a deep green banner with copy and a real room photo. No price. */
export default function FinalCta({ ctaHref = '/shop' }: { ctaHref?: string }) {
  return (
    <section className="bg-white pb-20 md:pb-28 pt-4">
      <div className="site-container">
        <Reveal variant="zoom" className="relative overflow-hidden rounded-[2rem] bg-primary-dark text-white">
          <span className="pointer-events-none absolute -left-24 -top-32 h-96 w-96 rounded-full bg-mint/15 blur-3xl" aria-hidden="true" />
          <div className="relative grid lg:grid-cols-2 items-stretch">
            <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
              <p className="eyebrow text-mint">Your Next Blinds</p>
              <h2 className="heading-display mt-4 text-[32px] md:text-[42px] lg:text-[48px]">Ready for darker, deeper sleep?</h2>
              <p className="mt-5 text-white/70 text-lg leading-relaxed">Made for your window. Fitted in minutes.</p>
              <div className="mt-9 flex flex-col sm:flex-row gap-3">
                <ButtonLink href={ctaHref} variant="light" className="sm:px-9" arrow>
                  Shop now
                </ButtonLink>
                <ButtonLink href="/how-to-measure" variant="outlineLight" className="sm:px-9">
                  How to measure
                </ButtonLink>
              </div>
              <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-white/75">
                {VALUE_PROPS.map((v) => (
                  <li key={v.title} className="flex items-center gap-2">
                    <Icon name="check" className="w-4 h-4 text-mint" strokeWidth={2.4} />
                    {v.title}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative min-h-[320px] lg:min-h-[520px]">
              <Image
                src="/img/eclipse/eclipseCore4.webp"
                alt="Two EclipseCore blackout blinds being closed in a bedroom"
                fill
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-b lg:bg-linear-to-r from-primary-dark via-primary-dark/10 to-transparent lg:via-transparent" />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
