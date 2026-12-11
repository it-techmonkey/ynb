'use client';

import { useState } from 'react';
import { Icon } from '../ui';
import type { Faq } from '@/data/content';

export default function FaqList({ items, defaultOpen = null }: { items: Faq[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  return (
    <ul className="space-y-3">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li
            key={f.q}
            className={`rounded-2xl border transition-colors duration-300 ${
              isOpen ? 'border-primary/15 bg-primary-soft/50' : 'border-line bg-white hover:border-foreground/20'
            }`}
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-6 px-5 md:px-6 py-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="text-base md:text-[17px] font-medium">{f.q}</span>
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-300 ${
                  isOpen ? 'rotate-45 bg-primary text-white' : 'bg-linen text-foreground/70'
                }`}
              >
                <Icon name="plus" className="w-4 h-4" strokeWidth={2} />
              </span>
            </button>
            <div className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
              <div className="overflow-hidden">
                <p className="px-5 md:px-6 pb-6 pr-14 md:pr-16 text-[15px] md:text-base text-muted leading-relaxed">{f.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
