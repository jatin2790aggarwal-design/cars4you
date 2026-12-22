'use client';

import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bookmark,
  Check,
  CheckCircle2,
  Copy,
  Printer,
  X,
} from 'lucide-react';
import {
  BOOKING_TOKEN_AMOUNT,
  NEXA_STUDIOS,
  formatINR,
  type AccessoryItem,
  type SavedBuildRecord,
  type VehicleModel,
  type VehicleTrim,
} from '@/lib/catalog';

interface BuildSummarySectionProps {
  model: VehicleModel;
  activeTrim: VehicleTrim;
  activeColor: string;
  selectedAddonItems: AccessoryItem[];
  addonsTotal: number;
  grandTotal: number;
  savedCount: number;
  latestReservation: SavedBuildRecord | null;
  onRemoveAddon: (addonId: string) => void;
  onSaveConfig: () => void;
  onSubmitReservation: (customer: {
    fullName: string;
    phone: string;
    email: string;
    studioCity: string;
  }) => SavedBuildRecord;
  onCopyRef: (refCode: string) => void;
  onOpenDrawer: () => void;
}

export function BuildSummarySection({
  model,
  activeTrim,
  activeColor,
  selectedAddonItems,
  addonsTotal,
  grandTotal,
  savedCount,
  latestReservation,
  onRemoveAddon,
  onSaveConfig,
  onSubmitReservation,
  onCopyRef,
  onOpenDrawer,
}: BuildSummarySectionProps) {
  const [showReserveForm, setShowReserveForm] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [studioCity, setStudioCity] = useState(NEXA_STUDIOS[0]);
  const [formError, setFormError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^[+\d\s-]{8,15}$/.test(trimmedPhone)) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    onSubmitReservation({
      fullName: trimmedName,
      phone: trimmedPhone,
      email: trimmedEmail,
      studioCity,
    });
    setShowReserveForm(false);
  };

  const handleCopy = (refCode: string) => {
    onCopyRef(refCode);
    setCopiedId(refCode);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === refCode ? null : prev));
    }, 1800);
  };

  return (
    <section id="order-summary" className="bg-surface-low py-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-surface-lowest border border-outline-variant grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Itemized Build Sheet */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:border-r border-outline-variant flex flex-col gap-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-outline-variant pb-4">
              <div className="flex flex-col gap-1">
                <span className="font-mono text-xs font-medium text-secondary uppercase tracking-wider">
                  Section 03 · Order Specification
                </span>
                <h2 className="font-headline font-semibold text-xl sm:text-[22px] leading-tight tracking-[-0.015em] text-on-surface">
                  Custom Build Sheet
                </h2>
              </div>
              <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                Ex-Showroom Delhi
              </span>
            </div>

            <div className="flex flex-col divide-y divide-outline-variant">
              {/* Base Vehicle Line */}
              <div className="py-4 flex items-baseline justify-between gap-4">
                <div className="flex flex-col gap-0.5 min-w-0">
                  <span className="font-body text-sm sm:text-[15px] font-medium text-on-surface">
                    {model.name} — {activeTrim.name} ({activeColor})
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                    Base Allocation · {activeTrim.transmission}
                  </span>
                </div>
                <span className="font-mono text-[13px] font-semibold text-on-surface tabular-nums whitespace-nowrap shrink-0">
                  {formatINR(activeTrim.price)}
                </span>
              </div>

              {/* Selected Accessories */}
              {selectedAddonItems.length > 0 ? (
                selectedAddonItems.map((acc) => (
                  <div
                    key={acc.id}
                    className="py-4 flex items-center justify-between gap-4"
                  >
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-body text-sm text-on-surface">
                        {acc.code} · {acc.name}
                      </span>
                      <span className="font-mono text-xs text-on-surface-variant">
                        {acc.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="font-mono text-[13px] font-medium text-on-surface tabular-nums whitespace-nowrap">
                        {formatINR(acc.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onRemoveAddon(acc.id)}
                        aria-label={`Remove ${acc.name} from build`}
                        className="p-1 text-on-surface-variant hover:text-secondary transition-colors duration-150 no-print"
                      >
                        <X className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-6 flex flex-wrap items-center justify-between gap-3 text-sm text-on-surface-variant">
                  <span>No optional accessories added. Standard factory specification selected.</span>
                  <a
                    href="#accessories"
                    className="font-mono text-xs text-secondary uppercase tracking-wide hover:underline whitespace-nowrap no-print"
                  >
                    Browse Modules
                  </a>
                </div>
              )}

              {/* Subtotal Breakdown */}
              <div className="pt-4 flex items-baseline justify-between gap-4 text-xs font-mono text-on-surface-variant">
                <span className="uppercase tracking-wide">
                  Accessories Subtotal ({selectedAddonItems.length})
                </span>
                <span className="tabular-nums font-medium text-on-surface">
                  {formatINR(addonsTotal)}
                </span>
              </div>
            </div>

            {/* Quiet Utility Links */}
            <div className="mt-auto pt-4 border-t border-outline-variant/70 flex flex-wrap items-center gap-5 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors duration-150"
              >
                <Printer className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                Print Build Sheet
              </button>
              <button
                type="button"
                onClick={onOpenDrawer}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors duration-150"
              >
                <Bookmark className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
                Saved Builds ({savedCount})
              </button>
            </div>
          </div>

          {/* Right: Total & Direct Purchase Action */}
          <div className="lg:col-span-5 p-6 sm:p-8 bg-surface-low flex flex-col justify-between gap-6 border-t lg:border-t-0 border-outline-variant">
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                  Configured Total
                </span>
                <span className="font-display font-bold text-3xl sm:text-[38px] leading-none tracking-[-0.025em] text-on-surface tabular-nums">
                  {formatINR(grandTotal)}
                </span>
              </div>

              <div className="flex items-center justify-between py-2.5 border-t border-b border-outline-variant">
                <span className="font-body text-sm text-on-surface-variant">
                  Refundable Booking Token
                </span>
                <span className="font-mono text-[13px] font-semibold text-secondary tabular-nums">
                  {formatINR(BOOKING_TOKEN_AMOUNT)}
                </span>
              </div>

              <p className="font-body text-sm leading-relaxed text-on-surface-variant text-pretty">
                Lock your custom build allocation at your nearest NEXA Studio. Remaining balance due at vehicle invoicing.
              </p>
            </div>

            <div className="flex flex-col gap-2.5 no-print">
              <button
                type="button"
                onClick={() => setShowReserveForm((prev) => !prev)}
                aria-expanded={showReserveForm}
                className="w-full inline-flex items-center justify-center px-6 py-3.5 bg-primary text-on-primary rounded-sm font-label text-sm font-semibold hover:bg-primary-container transition-colors duration-150 tabular-nums"
              >
                Reserve Build — {formatINR(BOOKING_TOKEN_AMOUNT)}
              </button>

              <button
                type="button"
                onClick={onSaveConfig}
                className="w-full inline-flex items-center justify-center px-6 py-3 bg-surface-lowest text-on-surface border border-outline-variant rounded-sm font-label text-sm font-semibold hover:bg-surface-container hover:border-primary transition-colors duration-150"
              >
                Save Configuration Reference
              </button>
            </div>

            {/* Inline Allocation Reservation Form */}
            <AnimatePresence initial={false}>
              {showReserveForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  onSubmit={handleSubmit}
                  className="overflow-hidden no-print"
                >
                  <div className="pt-4 border-t border-outline-variant flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-medium text-on-surface uppercase tracking-wide">
                        Allocation Details
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowReserveForm(false)}
                        className="font-mono text-xs text-on-surface-variant hover:text-on-surface"
                      >
                        Cancel
                      </button>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="res-name" className="font-mono text-[11px] text-on-surface-variant uppercase">
                        Full Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Aarav Mehta"
                        className="px-3 py-2 bg-surface-lowest border border-outline-variant rounded-sm text-sm text-on-surface focus:border-primary focus:outline-none"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1">
                        <label htmlFor="res-phone" className="font-mono text-[11px] text-on-surface-variant uppercase">
                          Mobile Number
                        </label>
                        <input
                          id="res-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98100 00000"
                          className="px-3 py-2 bg-surface-lowest border border-outline-variant rounded-sm text-sm text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>

                      <div className="flex flex-col gap-1">
                        <label htmlFor="res-email" className="font-mono text-[11px] text-on-surface-variant uppercase">
                          Email
                        </label>
                        <input
                          id="res-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="aarav@example.com"
                          className="px-3 py-2 bg-surface-lowest border border-outline-variant rounded-sm text-sm text-on-surface focus:border-primary focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1">
                      <label htmlFor="res-studio" className="font-mono text-[11px] text-on-surface-variant uppercase">
                        Preferred NEXA Studio
                      </label>
                      <select
                        id="res-studio"
                        value={studioCity}
                        onChange={(e) => setStudioCity(e.target.value)}
                        className="px-3 py-2 bg-surface-lowest border border-outline-variant rounded-sm text-sm text-on-surface focus:border-primary focus:outline-none"
                      >
                        {NEXA_STUDIOS.map((city) => (
                          <option key={city} value={city}>
                            {city}
                          </option>
                        ))}
                      </select>
                    </div>

                    {formError && (
                      <p role="alert" className="font-body text-xs text-secondary font-medium">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full mt-1 px-4 py-2.5 bg-secondary text-on-secondary rounded-sm font-label text-xs font-semibold hover:bg-secondary-container transition-colors duration-150"
                    >
                      Confirm Allocation Request
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Confirmation Banner */}
            <AnimatePresence initial={false}>
              {latestReservation && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                  role="status"
                  className="p-4 bg-surface-lowest border border-secondary flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-2.5 min-w-0">
                    <CheckCircle2
                      className="w-4 h-4 text-secondary mt-0.5 shrink-0"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="font-label text-xs font-semibold text-on-surface">
                        Build Allocation Reserved
                      </span>
                      <span className="font-mono text-xs text-on-surface-variant tabular-nums truncate">
                        REF: {latestReservation.refCode}
                      </span>
                      {latestReservation.customer && (
                        <span className="font-body text-xs text-on-surface-variant truncate">
                          {latestReservation.customer.studioCity}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(latestReservation.refCode)}
                    aria-label="Copy reservation reference code"
                    className="p-1.5 border border-outline-variant hover:border-primary text-on-surface-variant hover:text-on-surface rounded-sm transition-colors shrink-0 no-print"
                  >
                    {copiedId === latestReservation.refCode ? (
                      <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
