import { Icon } from '../ui';
import { VALUE_PROPS } from '@/data/content';

/** Four key product promises in a quiet band. Left-aligned to the page grid. */
export default function ValueBar({ tone = 'linen' }: { tone?: 'linen' | 'white' }) {
  const linen = tone === 'linen';
  return (
    <section className={linen ? 'bg-linen border-y border-sand' : 'bg-white border-y border-line'} aria-label="Why customers choose EclipseCore">
      <ul className="site-container grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7 py-8 lg:py-10">
        {VALUE_PROPS.map((v, i) => (
          <li key={v.title} className={`flex items-center gap-3 md:gap-4 ${i > 0 ? `lg:border-l lg:pl-8 ${linen ? 'lg:border-sand' : 'lg:border-line'}` : ''}`}>
            <span className={`flex h-10 w-10 md:h-12 md:w-12 shrink-0 items-center justify-center rounded-xl md:rounded-2xl text-primary ${linen ? 'bg-white' : 'bg-primary-soft'}`}>
              <Icon name={v.icon} className="w-5 h-5 md:w-6 md:h-6" />
            </span>
            <span>
              <span className="block text-sm md:text-[15px] font-semibold leading-snug">{v.title}</span>
              <span className="mt-0.5 block text-[13px] md:text-sm text-muted leading-snug">{v.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
