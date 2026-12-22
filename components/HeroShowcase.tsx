'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { Factory, ReceiptText, ShieldCheck } from 'lucide-react';
import {
  PAINT_FINISHES,
  formatINR,
  formatLakh,
  type VehicleModel,
  type VehicleTrim,
} from '@/lib/catalog';

interface HeroShowcaseProps {
  model: VehicleModel;
  activeTrim: VehicleTrim;
  activeColor: string;
  onSelectTrim: (trimId: string) => void;
  onSelectColor: (colorName: string) => void;
}

const HIGHLIGHTS = [
  {
    icon: Factory,
    title: 'Factory-Fitted Kit',
    desc: 'OEM warranty retained on all modules.',
  },
  {
    icon: ShieldCheck,
    title: 'Direct NEXA Delivery',
    desc: 'Pre-installed prior to handover.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Pricing',
    desc: 'Itemized ex-showroom build sheet.',
  },
];

export function HeroShowcase({
  model,
  activeTrim,
  activeColor,
  onSelectTrim,
  onSelectColor,
}: HeroShowcaseProps) {
  const activePaintObj =
    PAINT_FINISHES.find((f) => f.name === activeColor) ?? PAINT_FINISHES[0];

  return (
    <section id="top" className="border-b border-outline-variant bg-surface">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Column: Identity, Telemetry, Variant & Finish */}
          <div className="lg:col-span-5 py-8 lg:pr-8 lg:border-r border-outline-variant flex flex-col justify-between gap-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={model.key}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
                className="flex flex-col gap-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium text-secondary uppercase tracking-wider">
                    {model.chassis}
                  </span>
                  <span className="font-mono text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                    BS6 Phase II
                  </span>
                </div>

                <h1 className="font-display font-bold text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.06] tracking-[-0.03em] text-on-surface text-balance uppercase">
                  {model.name}
                </h1>

                <p className="font-body text-base leading-relaxed text-on-surface-variant text-pretty max-w-prose">
                  {model.desc}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* 3-Metric Telemetry Strip */}
            <div className="grid grid-cols-3 border-t border-b border-outline-variant py-4">
              {model.metrics.map((metric, idx) => (
                <div
                  key={metric.lbl}
                  className={`${
                    idx === 0
                      ? 'pr-2 sm:pr-3 border-r border-outline-variant'
                      : idx === 1
                        ? 'px-2 sm:px-3 border-r border-outline-variant'
                        : 'pl-2 sm:pl-3'
                  }`}
                >
                  <div className="font-mono text-base sm:text-lg font-semibold text-on-surface tabular-nums leading-snug">
                    {metric.val}
                  </div>
                  <div className="font-mono text-[11px] sm:text-xs text-on-surface-variant uppercase tracking-wide mt-0.5 truncate">
                    {metric.lbl}
                  </div>
                </div>
              ))}
            </div>

            {/* Variant & Exterior Finish Configurator */}
            <div className="flex flex-col gap-6">
              <div className="flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                    01. Select Variant (Ex-Showroom)
                  </span>
                  <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                    {formatINR(activeTrim.price)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {model.trims.map((trim) => {
                    const isSelected = trim.id === activeTrim.id;
                    return (
                      <button
                        key={trim.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => onSelectTrim(trim.id)}
                        className={`p-3 text-left border rounded-sm transition-colors duration-150 ${
                          isSelected
                            ? 'border-primary bg-surface-low'
                            : 'border-outline-variant bg-surface-lowest hover:border-primary'
                        }`}
                      >
                        <div className="font-label text-xs sm:text-[13px] font-semibold text-on-surface truncate">
                          {trim.name}
                        </div>
                        <div className="flex items-center justify-between gap-2 mt-1">
                          <span
                            className={`font-mono text-xs font-medium tabular-nums ${
                              isSelected ? 'text-secondary' : 'text-on-surface-variant'
                            }`}
                          >
                            {formatLakh(trim.price)}
                          </span>
                          <span className="hidden sm:inline font-mono text-[11px] text-on-surface-variant truncate">
                            {trim.transmission.replace(' Manual', ' MT').replace(' Auto', ' AT')}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Paint Swatches */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-outline-variant">
                <div className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                  02. Finish:{' '}
                  <strong className="text-on-surface font-semibold normal-case tracking-normal ml-0.5">
                    {activeColor}
                  </strong>
                  <span className="hidden sm:inline text-on-surface-variant ml-1.5">
                    · {activePaintObj.note}
                  </span>
                </div>

                <div
                  className="flex items-center gap-2.5"
                  role="radiogroup"
                  aria-label="Exterior paint finish"
                >
                  {PAINT_FINISHES.map((finish) => {
                    const isSelected = finish.name === activeColor;
                    return (
                      <button
                        key={finish.name}
                        type="button"
                        role="radio"
                        aria-label={finish.name}
                        aria-checked={isSelected}
                        title={finish.name}
                        onClick={() => onSelectColor(finish.name)}
                        className={`w-7 h-7 rounded-full transition-transform duration-150 ${finish.swatchClass} ${
                          isSelected
                            ? 'border-2 border-secondary ring-2 ring-outline-variant/60 ring-offset-2 ring-offset-surface scale-105'
                            : 'border border-outline-variant hover:scale-105'
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: High-Contrast Studio Imagery */}
          <div className="lg:col-span-7 py-8 lg:pl-8 flex flex-col justify-between gap-4">
            <div className="relative bg-surface-lowest border border-outline-variant overflow-hidden flex-1 flex flex-col">
              <div className="relative w-full aspect-video lg:flex-1 lg:min-h-[340px] bg-surface-low overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={model.key}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={model.image}
                      alt={model.imageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className="object-cover object-center"
                      referrerPolicy="no-referrer"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Studio Plate Caption Bar */}
              <div className="border-t border-outline-variant px-4 py-2.5 bg-surface-low flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                  {model.caption}
                </span>
                <div className="flex items-center gap-3 font-mono text-xs text-on-surface uppercase tracking-wide tabular-nums">
                  <span className="hidden sm:inline-flex items-center gap-1.5 text-on-surface-variant">
                    <span
                      className="inline-block w-2.5 h-2.5 rounded-full border border-outline-variant"
                      style={{ backgroundColor: activePaintObj.hex }}
                      aria-hidden="true"
                    />
                    {activeColor}
                  </span>
                  <span className="hidden sm:inline text-outline-variant" aria-hidden="true">
                    ·
                  </span>
                  <span>India Spec MY26</span>
                </div>
              </div>
            </div>

            {/* 3-Column Hardware Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border border-outline-variant bg-surface-lowest">
              {HIGHLIGHTS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className={`p-4 flex items-start gap-3 ${
                      idx < HIGHLIGHTS.length - 1
                        ? 'border-b sm:border-b-0 sm:border-r border-outline-variant'
                        : ''
                    }`}
                  >
                    <Icon className="w-4 h-4 text-secondary mt-0.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                    <div className="flex flex-col gap-0.5">
                      <span className="font-label text-xs font-semibold text-on-surface">
                        {item.title}
                      </span>
                      <span className="font-body text-xs leading-snug text-on-surface-variant">
                        {item.desc}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
