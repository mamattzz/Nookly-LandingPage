import { CalendarDays, EyeOff, Palette, PauseCircle, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PALETTE_LIST } from '../theme/palettes';
import { Reveal } from './MotionPrimitives';

const FEATURE_ICONS = [
  Sparkles,
  SlidersHorizontal,
  Palette,
  CalendarDays,
  PauseCircle,
  EyeOff,
];

export function FeaturesSection() {
  const { content, tokens, palette, setPalette, mode } = useApp();

  return (
    <section id="fitur" className="scroll-mt-24 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-medium text-[var(--accent)]">{content.features.eyebrow}</p>
          <h2 className="mt-2 text-[28px] font-semibold leading-[1.18] tracking-[-0.02em] text-[var(--text-primary)] sm:text-[36px]">
            {content.features.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)]">
            {content.features.subtitle}
          </p>
        </Reveal>

        {/* Asymmetric editorial grid (avoids uniform 3x2 template look) */}
        <div className="mt-10 grid gap-4 md:grid-cols-12">
          {content.features.items.map((item, idx) => {
            const Icon = FEATURE_ICONS[idx] ?? Sparkles;
            // Deliberate visual rhythm: 7+5, 5+7, 6+6
            const spanClass =
              idx === 0
                ? 'md:col-span-7'
                : idx === 1
                  ? 'md:col-span-5'
                  : idx === 2
                    ? 'md:col-span-5'
                    : idx === 3
                      ? 'md:col-span-7'
                      : 'md:col-span-6';

            return (
              <Reveal key={item.id} delay={Math.min(idx * 0.045, 0.18)} className={spanClass}>
                <article className="nookly-hover-lift theme-surface flex h-full flex-col justify-between rounded-[24px] border border-[var(--hairline)] bg-[var(--surface)] p-6">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--raised)] text-[var(--accent)] theme-surface">
                        <Icon className="h-[18px] w-[18px]" strokeWidth={1.65} />
                      </span>
                      <span className="tnum text-xs font-medium text-[var(--text-muted)]">
                        {item.tag}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold leading-snug tracking-[-0.01em] text-[var(--text-primary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.body}
                    </p>
                  </div>

                  {/* Subtle product-rooted micro-details for the two lead cards */}
                  {idx === 0 && (
                    <div className="mt-5 flex flex-wrap items-center gap-1.5 border-t border-[var(--hairline)] pt-4">
                      {(['menstrual', 'follicular', 'ovulation', 'luteal'] as const).map((pKey) => (
                        <span
                          key={pKey}
                          className="rounded-full px-2.5 py-1 text-xs font-medium"
                          style={{
                            backgroundColor: tokens.phases[pKey].container,
                            color: tokens.phases[pKey].content,
                          }}
                        >
                          {content.phone.phases[pKey].pill}
                        </span>
                      ))}
                    </div>
                  )}

                  {idx === 2 && (
                    <div className="mt-5 flex items-center justify-between rounded-2xl bg-[var(--bg)] px-3.5 py-2.5 theme-surface">
                      <div className="flex items-center gap-2">
                        {PALETTE_LIST.map((p) => {
                          const active = palette === p.id;
                          return (
                            <button
                              key={p.id}
                              type="button"
                              onClick={() => setPalette(p.id)}
                              aria-label={p.name.en}
                              title={p.name.en}
                              className="nookly-press h-6 w-6 cursor-pointer rounded-full border"
                              style={{
                                backgroundColor: p[mode].swatch,
                                borderColor: active ? 'var(--text-primary)' : 'var(--hairline-strong)',
                                transform: active ? 'scale(1.12)' : undefined,
                              }}
                            />
                          );
                        })}
                      </div>
                      <span className="tnum text-[11px] font-medium text-[var(--text-muted)]">
                        WCAG AA
                      </span>
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
