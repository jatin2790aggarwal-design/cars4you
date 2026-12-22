'use client';

import { AnimatePresence, motion } from 'motion/react';
import type { VehicleModel } from '@/lib/catalog';

interface SpecBlocksSectionProps {
  model: VehicleModel;
}

export function SpecBlocksSection({ model }: SpecBlocksSectionProps) {
  return (
    <section id="specifications" className="border-b border-outline-variant bg-surface-low py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-secondary uppercase tracking-wider">
              Section 01 · Engineering Telemetry
            </span>
            <h2 className="font-headline font-semibold text-2xl sm:text-[28px] leading-tight tracking-[-0.02em] text-on-surface">
              Structured Specification Blocks
            </h2>
          </div>
          <span className="font-mono text-[13px] font-medium text-on-surface-variant uppercase tracking-wide">
            {model.badge}
          </span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={model.key}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
          >
            {model.specs.map((block) => (
              <article
                key={block.code}
                className="h-full bg-surface-lowest border border-outline-variant p-6 flex flex-col gap-4"
              >
                <div className="flex items-baseline justify-between gap-2 border-b border-outline-variant pb-3">
                  <h3 className="font-label text-base font-semibold text-on-surface">
                    {block.title}
                  </h3>
                  <span className="font-mono text-xs font-medium text-secondary shrink-0">
                    {block.code}
                  </span>
                </div>

                <dl className="flex flex-col divide-y divide-outline-variant/80">
                  {block.rows.map(([label, value]) => (
                    <div
                      key={label}
                      className="py-2.5 flex items-baseline justify-between gap-3"
                    >
                      <dt className="font-body text-sm text-on-surface-variant">
                        {label}
                      </dt>
                      <dd className="font-mono text-[13px] font-medium text-on-surface tabular-nums text-right">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
