import { ButtonLink, Icon, Reveal, SectionHeading } from '../ui';
import { COMPARISON, type CompareValue } from '@/data/content';

function Mark({ value, ours }: { value: CompareValue; ours: boolean }) {
  if (value === 'yes')
    return (
      <>
        <span className={`flex h-7 w-7 items-center justify-center rounded-full ${ours ? 'bg-mint text-ink' : 'bg-primary-soft text-primary'}`}>
          <Icon name="check" className="w-4 h-4" strokeWidth={2.6} />
        </span>
        <span className="sr-only">Yes</span>
      </>
    );
  if (value === 'partial')
    return (
      <>
        <Icon name="minus-circle" className="w-6 h-6 text-foreground/35" />
        <span className="ml-1 hidden sm:inline text-[13px] text-muted">Partly</span>
        <span className="sr-only sm:hidden">Partly</span>
      </>
    );
  return (
    <>
      <Icon name="x-circle" className="w-6 h-6 text-foreground/25" />
      <span className="sr-only">No</span>
    </>
  );
}

export default function Comparison({ ctaHref = '/shop' }: { ctaHref?: string }) {
  const cols = COMPARISON.columns;
  const last = COMPARISON.rows.length - 1;
  return (
    <section id="compare" className="bg-white py-20 md:py-28">
      <div className="site-container">
        <SectionHeading center eyebrow="Compare" title={COMPARISON.title} sub={COMPARISON.body} />

        <Reveal className="mt-12 mx-auto max-w-4xl">
          <div className="relative overflow-x-auto scrollbar-hide pt-4">
            <table className="w-full border-separate border-spacing-0 text-[13px] sm:text-sm md:text-[15px]">
              <thead>
                <tr>
                  <th className="w-[34%] sm:w-[40%] pb-4 pt-5 text-left font-normal text-muted">Feature</th>
                  {cols.map((c, i) => (
                    <th
                      key={c}
                      scope="col"
                      className={`relative px-1.5 sm:px-3 pb-4 pt-5 text-center font-semibold leading-tight ${
                        i === 0 ? 'rounded-t-2xl bg-primary text-white' : 'text-foreground/70'
                      }`}
                    >
                      {i === 0 && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-mint px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink">
                          Our pick
                        </span>
                      )}
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map((r, ri) => (
                  <tr key={r.label} className="group">
                    <th scope="row" className="border-t border-line py-4 pr-4 text-left font-normal text-foreground group-hover:text-primary transition-colors">
                      {r.label}
                    </th>
                    {r.values.map((v, i) => (
                      <td
                        key={cols[i]}
                        className={`py-4 px-1.5 sm:px-3 ${
                          i === 0 ? `bg-primary border-t border-white/10 ${ri === last ? 'rounded-b-2xl' : ''}` : 'border-t border-line'
                        }`}
                      >
                        <span className="flex items-center justify-center">
                          <Mark value={v} ours={i === 0} />
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-5">
            <p className="text-xs text-muted">{COMPARISON.footnote}</p>
            <ButtonLink href={ctaHref} arrow>
              Shop now
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
