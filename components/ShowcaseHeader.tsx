'use client';

import { motion } from 'motion/react';
import {
  MODELS,
  MODEL_ORDER,
  formatLakhCompact,
  type ModelKey,
} from '@/lib/catalog';

interface ShowcaseHeaderProps {
  activeModel: ModelKey;
  onSelectModel: (key: ModelKey) => void;
  addonCount: number;
  grandTotal: number;
  savedCount: number;
  onOpenDrawer: () => void;
}

export function ShowcaseHeader({
  activeModel,
  onSelectModel,
  addonCount,
  grandTotal,
  savedCount,
  onOpenDrawer,
}: ShowcaseHeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-sm border-b border-outline-variant no-print">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Brand Zone */}
        <a
          href="#top"
          className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-secondary"
        >
          <span className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 bg-secondary shrink-0" aria-hidden="true" />
            <span className="font-headline font-semibold text-base tracking-tight text-on-surface uppercase">
              Maruti Suzuki
            </span>
          </span>
          <span className="hidden sm:inline-block h-4 w-px bg-outline-variant" aria-hidden="true" />
          <span className="hidden sm:inline-block font-mono text-xs text-on-surface-variant uppercase tracking-wide">
            NEXA Custom Spec
          </span>
        </a>

        {/* Model Switcher Tabs (Desktop) */}
        <nav aria-label="Vehicle model selector" className="hidden md:flex items-center">
          <div role="tablist" aria-label="Maruti Suzuki India models" className="flex items-center gap-6 lg:gap-8">
            {MODEL_ORDER.map((key) => {
              const isSelected = key === activeModel;
              return (
                <button
                  key={key}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => onSelectModel(key)}
                  className={`relative py-5 font-label text-sm font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isSelected
                      ? 'text-on-surface'
                      : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {MODELS[key].tabLabel}
                  {isSelected && (
                    <motion.span
                      layoutId="activeModelUnderline"
                      transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-secondary"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label={`Open build summary and saved specs (${addonCount} accessories selected${savedCount > 0 ? `, ${savedCount} saved` : ''})`}
            className="inline-flex items-center gap-2 px-2.5 sm:px-3.5 py-2 border border-outline-variant bg-surface-lowest rounded-sm hover:border-primary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            <span className="hidden sm:inline font-mono text-xs text-on-surface-variant uppercase tracking-wide">
              Build
            </span>
            <span
              className="inline-flex items-center justify-center min-w-5 h-5 px-1.5 bg-secondary text-on-secondary rounded-sm font-mono text-xs font-medium tabular-nums"
              aria-hidden="true"
            >
              {addonCount}
            </span>
          </button>

          <a
            href="#order-summary"
            className="inline-flex items-center justify-center px-3 sm:px-5 py-2 bg-primary text-on-primary rounded-sm font-label text-xs sm:text-sm font-semibold hover:bg-primary-container transition-colors duration-150 whitespace-nowrap shrink-0 tabular-nums"
          >
            Order {formatLakhCompact(grandTotal)}
          </a>
        </div>
      </div>

      {/* Mobile Model Switcher */}
      <div className="md:hidden border-t border-outline-variant px-4 flex items-center gap-6 overflow-x-auto h-10">
        {MODEL_ORDER.map((key) => {
          const isSelected = key === activeModel;
          return (
            <button
              key={key}
              role="tab"
              type="button"
              aria-selected={isSelected}
              onClick={() => onSelectModel(key)}
              className={`relative h-full inline-flex items-center font-label text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                isSelected
                  ? 'text-on-surface'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {MODELS[key].tabLabel}
              {isSelected && (
                <motion.span
                  layoutId="activeModelUnderlineMobile"
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  className="absolute inset-x-0 bottom-0 h-0.5 bg-secondary"
                  aria-hidden="true"
                />
              )}
            </button>
          );
        })}
      </div>
    </header>
  );
}
