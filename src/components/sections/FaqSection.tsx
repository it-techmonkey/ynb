import Link from 'next/link';
import FaqList from './FaqList';
import { Icon, Reveal, SectionHeading } from '../ui';
import { CONTACT, type Faq } from '@/data/content';

export function ContactCard() {
  return (
    <div className="night-glow relative overflow-hidden rounded-3xl p-7 text-white">
      <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-mint">
        <Icon name="chat" className="w-5.5 h-5.5" />
      </span>
      <p className="mt-5 text-lg font-semibold">Still have questions?</p>
      <p className="mt-1.5 text-sm text-white/65 leading-relaxed">Our US-based team can help with sizing, fitting and orders.</p>
      <div className="mt-6 space-y-2 text-sm">
        <a href={CONTACT.phoneHref} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 font-medium transition-colors hover:bg-white/10">
          <Icon name="phone" className="w-4.5 h-4.5 text-mint" />
          {CONTACT.phone}
        </a>
        <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-3 rounded-xl bg-white/5 px-4 py-3 font-medium transition-colors hover:bg-white/10 break-all">
          <Icon name="mail" className="w-4.5 h-4.5 shrink-0 text-mint" />
          {CONTACT.email}
        </a>
      </div>
    </div>
  );
}

export default function FaqSection({ items, more = true, tone = 'white' }: { items: Faq[]; more?: boolean; tone?: 'white' | 'linen' }) {
  return (
    <section id="faq" className={`${tone === 'linen' ? 'bg-linen' : 'bg-white'} py-20 md:py-28`}>
      <div className="site-container grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" />
          <Reveal className="mt-8 max-w-sm">
            <ContactCard />
          </Reveal>
        </div>
        <Reveal>
          <FaqList items={items} defaultOpen={0} />
          {more && (
            <Link href="/faq" className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="underline underline-offset-4 decoration-primary/30 group-hover:decoration-primary">See all questions</span>
              <Icon name="arrow" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
