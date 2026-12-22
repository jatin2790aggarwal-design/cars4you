'use client';

import Image from 'next/image';
import { Check, Layers, Lightbulb, Plus, RotateCcw, Wind } from 'lucide-react';
import {
  ACCESSORIES,
  formatINR,
  type AccessoryItem,
  type ModelKey,
} from '@/lib/catalog';

interface AccessoriesSectionProps {
  activeModel: ModelKey;
  selectedAddons: Set<string>;
  addonsTotal: number;
  onToggleAddon: (addonId: string) => void;
  onResetAddons: () => void;
}

const TECHNICAL_ICONS: Record<string, typeof Wind> = {
  'snorkel-kit': Wind,
  'cabin-liners': Layers,
  'led-aux': Lightbulb,
};

function AccessoryHeaderGraphic({ item }: { item: AccessoryItem }) {
  const Icon = TECHNICAL_ICONS[item.id] ?? Layers;
  return (
    <div className="border-b border-outline-variant bg-surface-low h-48 p-5 flex flex-col justify-between">
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
          {item.category}
        </span>
        <div className="w-9 h-9 border border-outline-variant bg-surface-lowest flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-secondary" strokeWidth={1.75} aria-hidden="true" />
        </div>
      </div>

      <dl className="grid grid-cols-1 divide-y divide-outline-variant/80 border-t border-outline-variant pt-1">
        {item.specs.map(([label, val]) => (
          <div key={label} className="py-1.5 flex items-baseline justify-between gap-2">
            <dt className="font-body text-xs text-on-surface-variant">{label}</dt>
            <dd className="font-mono text-xs font-medium text-on-surface tabular-nums text-right">
              {val}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function AccessoriesSection({
  activeModel,
  selectedAddons,
  addonsTotal,
  onToggleAddon,
  onResetAddons,
}: AccessoriesSectionProps) {
  return (
    <section id="accessories" className="border-b border-outline-variant bg-surface py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-secondary uppercase tracking-wider">
              Section 02 · Modular Hardware
            </span>
            <h2 className="font-headline font-semibold text-2xl sm:text-[28px] leading-tight tracking-[-0.02em] text-on-surface">
              Individual Customizations &amp; Accessories
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums whitespace-nowrap">
              Accessories: {formatINR(addonsTotal)}
            </span>
            <button
              type="button"
              onClick={onResetAddons}
              disabled={selectedAddons.size === 0}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 border border-outline-variant bg-surface-lowest rounded-sm font-mono text-xs font-medium text-on-surface-variant hover:text-on-surface hover:border-primary disabled:opacity-45 disabled:pointer-events-none transition-colors duration-150 whitespace-nowrap shrink-0 no-print"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch">
          {ACCESSORIES.map((acc) => {
            const isAdded = selectedAddons.has(acc.id);
            const isModelSpecific = !acc.compatibleWith.includes(activeModel);

            return (
              <article
                key={acc.id}
                className={`group h-full bg-surface-lowest border flex flex-col justify-between transition-colors duration-150 ${
                  isAdded ? 'border-primary' : 'border-outline-variant hover:border-outline'
                }`}
              >
                <div className="flex flex-col flex-1">
                  {acc.image ? (
                    <div className="relative h-48 border-b border-outline-variant bg-surface-low overflow-hidden">
                      <Image
                        src={acc.image}
                        alt={acc.imageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover object-center transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  ) : (
                    <AccessoryHeaderGraphic item={acc} />
                  )}

                  <div className="p-6 flex flex-col gap-2.5 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                        {acc.code}
                        {isModelSpecific ? ' · Jimny 4x4 Spec' : ''}
                      </span>
                      <span
                        className={`font-mono text-[13px] font-semibold tabular-nums whitespace-nowrap ${
                          isAdded ? 'text-secondary' : 'text-on-surface'
                        }`}
                      >
                        +{formatINR(acc.price)}
                      </span>
                    </div>

                    <h3 className="font-label text-lg font-semibold leading-snug text-on-surface text-balance">
                      {acc.name}
                    </h3>

                    <p className="font-body text-sm leading-relaxed text-on-surface-variant text-pretty">
                      {acc.desc}
                    </p>
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-outline-variant flex items-center justify-between gap-3 bg-surface-low">
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                    {isAdded ? 'Included in Build' : 'Optional Module'}
                  </span>
                  <button
                    type="button"
                    aria-pressed={isAdded}
                    onClick={() => onToggleAddon(acc.id)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-sm font-label text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 no-print ${
                      isAdded
                        ? 'bg-secondary text-on-secondary hover:bg-secondary-container'
                        : 'bg-primary text-on-primary hover:bg-primary-container'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" strokeWidth={2.25} aria-hidden="true" />
                        Added
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                        Add Module
                      </>
                    )}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
