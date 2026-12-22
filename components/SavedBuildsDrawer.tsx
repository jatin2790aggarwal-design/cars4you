'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Copy, Printer, Trash2, X } from 'lucide-react';
import {
  formatINR,
  type AccessoryItem,
  type SavedBuildRecord,
  type VehicleModel,
  type VehicleTrim,
} from '@/lib/catalog';

interface SavedBuildsDrawerProps {
  open: boolean;
  onClose: () => void;
  model: VehicleModel;
  activeTrim: VehicleTrim;
  activeColor: string;
  selectedAddonItems: AccessoryItem[];
  grandTotal: number;
  savedBuilds: SavedBuildRecord[];
  onLoadBuild: (record: SavedBuildRecord) => void;
  onDeleteBuild: (id: string) => void;
  onCopyRef: (refCode: string) => void;
}

export function SavedBuildsDrawer({
  open,
  onClose,
  model,
  activeTrim,
  activeColor,
  selectedAddonItems,
  grandTotal,
  savedBuilds,
  onLoadBuild,
  onDeleteBuild,
  onCopyRef,
}: SavedBuildsDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Active build and saved specifications"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="absolute inset-0 bg-primary/40"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
            className="relative z-10 w-full max-w-md bg-surface-lowest border-l border-outline-variant h-full flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between gap-4 bg-surface">
              <div className="flex flex-col gap-0.5">
                <span className="font-mono text-xs text-secondary uppercase tracking-wider">
                  NEXA Spec Dossier
                </span>
                <h2 className="font-headline font-semibold text-lg text-on-surface">
                  Build &amp; Saved Specs
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close build drawer"
                className="p-2 border border-outline-variant hover:border-primary rounded-sm text-on-surface-variant hover:text-on-surface transition-colors"
              >
                <X className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8">
              {/* Active Build Snapshot */}
              <div className="border border-outline-variant bg-surface-low p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
                    Active Configuration
                  </span>
                  <span className="font-mono text-xs font-semibold text-secondary tabular-nums">
                    {selectedAddonItems.length} Modules
                  </span>
                </div>

                <div>
                  <div className="font-label text-sm font-semibold text-on-surface">
                    {model.name} — {activeTrim.name}
                  </div>
                  <div className="font-mono text-xs text-on-surface-variant mt-0.5">
                    {activeColor}
                  </div>
                </div>

                <div className="flex items-baseline justify-between pt-3 border-t border-outline-variant">
                  <span className="font-mono text-xs text-on-surface-variant uppercase">
                    Ex-Showroom Total
                  </span>
                  <span className="font-mono text-base font-semibold text-on-surface tabular-nums">
                    {formatINR(grandTotal)}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-1">
                  <a
                    href="#order-summary"
                    onClick={onClose}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-primary text-on-primary rounded-sm font-label text-xs font-semibold hover:bg-primary-container transition-colors"
                  >
                    Order Summary
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      window.setTimeout(() => window.print(), 200);
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-surface-lowest border border-outline-variant text-on-surface rounded-sm font-label text-xs font-semibold hover:border-primary transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                    Print Sheet
                  </button>
                </div>
              </div>

              {/* Saved Configurations & Reservations */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between border-b border-outline-variant pb-2">
                  <span className="font-mono text-xs font-medium text-on-surface uppercase tracking-wide">
                    Saved References &amp; Reservations
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant tabular-nums">
                    {savedBuilds.length}
                  </span>
                </div>

                {savedBuilds.length === 0 ? (
                  <p className="font-body text-sm text-on-surface-variant py-6">
                    No saved builds yet. Use &ldquo;Save Configuration Reference&rdquo; or submit an allocation reservation in the build sheet to keep records here.
                  </p>
                ) : (
                  <div className="flex flex-col divide-y divide-outline-variant border-b border-outline-variant">
                    {savedBuilds.map((record) => (
                      <div key={record.id} className="py-4 flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-xs font-medium uppercase tracking-wide ${
                              record.type === 'reservation'
                                ? 'text-secondary'
                                : 'text-on-surface-variant'
                            }`}
                          >
                            {record.type === 'reservation' ? 'Reserved Allocation' : 'Saved Spec'} ·{' '}
                            {record.refCode}
                          </span>
                          <span className="font-mono text-xs font-semibold text-on-surface tabular-nums">
                            {formatINR(record.grandTotal)}
                          </span>
                        </div>

                        <div className="font-label text-sm font-semibold text-on-surface">
                          {record.modelName} — {record.trimName}
                        </div>

                        <div className="font-body text-xs text-on-surface-variant">
                          {record.color} · {record.addonIds.length}{' '}
                          {record.addonIds.length === 1 ? 'accessory' : 'accessories'}
                          {record.customer ? ` · ${record.customer.studioCity}` : ''}
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => onLoadBuild(record)}
                            className="px-3 py-1.5 bg-surface-low border border-outline-variant hover:border-primary rounded-sm font-mono text-xs font-medium text-on-surface transition-colors"
                          >
                            Restore
                          </button>
                          <button
                            type="button"
                            onClick={() => onCopyRef(record.refCode)}
                            aria-label={`Copy reference ${record.refCode}`}
                            className="p-1.5 border border-outline-variant hover:border-primary rounded-sm text-on-surface-variant hover:text-on-surface transition-colors"
                          >
                            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteBuild(record.id)}
                            aria-label={`Delete saved build ${record.refCode}`}
                            className="p-1.5 border border-outline-variant hover:border-secondary rounded-sm text-on-surface-variant hover:text-secondary transition-colors ml-auto"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
