'use client';

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { CheckCircle2 } from 'lucide-react';
import {
  ACCESSORIES,
  MODELS,
  generateBookingRef,
  type ModelKey,
  type SavedBuildRecord,
  type ViewMode,
} from '@/lib/catalog';
import { ShowcaseHeader } from '@/components/ShowcaseHeader';
import { HeroShowcase } from '@/components/HeroShowcase';
import { SpecBlocksSection } from '@/components/SpecBlocksSection';
import { AccessoriesSection } from '@/components/AccessoriesSection';
import { BuildSummarySection } from '@/components/BuildSummarySection';
import { SavedBuildsDrawer } from '@/components/SavedBuildsDrawer';

const STORAGE_KEY = 'nexa_custom_spec_saved_v1';
const STORAGE_EVENT = 'nexa_custom_spec_storage_change';
const EMPTY_BUILDS: SavedBuildRecord[] = [];

let cachedRaw: string | null = null;
let cachedParsed: SavedBuildRecord[] = EMPTY_BUILDS;

function subscribeToSavedBuilds(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener(STORAGE_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function getSavedBuildsSnapshot(): SavedBuildRecord[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = EMPTY_BUILDS;
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? (parsed as SavedBuildRecord[]) : EMPTY_BUILDS;
    return cachedParsed;
  } catch {
    return EMPTY_BUILDS;
  }
}

function getSavedBuildsServerSnapshot(): SavedBuildRecord[] {
  return EMPTY_BUILDS;
}

export function CustomSpecApp() {
  const [activeModelKey, setActiveModelKey] = useState<ModelKey>('jimny');
  const [activeTrimId, setActiveTrimId] = useState<string>(MODELS.jimny.defaultTrim);
  const [activeColor, setActiveColor] = useState<string>(MODELS.jimny.defaultColor);
  const [viewMode, setViewMode] = useState<ViewMode>('hero');
  const [selectedAddons, setSelectedAddons] = useState<Set<string>>(
    () => new Set(['wheel-pack', 'skid-plate'])
  );
  const savedBuilds = useSyncExternalStore(
    subscribeToSavedBuilds,
    getSavedBuildsSnapshot,
    getSavedBuildsServerSnapshot
  );
  const [latestReservation, setLatestReservation] = useState<SavedBuildRecord | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const persistBuilds = useCallback((records: SavedBuildRecord[]) => {
    try {
      const serialized = JSON.stringify(records);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = records;
      window.dispatchEvent(new Event(STORAGE_EVENT));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const activeModel = MODELS[activeModelKey];
  const activeTrim = useMemo(() => {
    return (
      activeModel.trims.find((t) => t.id === activeTrimId) ??
      activeModel.trims[0]
    );
  }, [activeModel, activeTrimId]);

  const selectedAddonItems = useMemo(
    () => ACCESSORIES.filter((acc) => selectedAddons.has(acc.id)),
    [selectedAddons]
  );

  const addonsTotal = useMemo(
    () => selectedAddonItems.reduce((sum, acc) => sum + acc.price, 0),
    [selectedAddonItems]
  );

  const grandTotal = activeTrim.price + addonsTotal;

  const handleSelectModel = useCallback((key: ModelKey) => {
    setActiveModelKey(key);
    setActiveTrimId(MODELS[key].defaultTrim);
    setActiveColor(MODELS[key].defaultColor);
    setLatestReservation(null);
  }, []);

  const handleSelectColor = useCallback(
    (colorName: string) => {
      setActiveColor(colorName);
      // Automatically reveal Side View when choosing a non-native finish on a
      // model whose 3/4 hero plate isn't crimson-chroma recolorable, so the user
      // immediately sees the actual paint color reflected on the body panels.
      const model = MODELS[activeModelKey];
      if (
        viewMode === 'hero' &&
        !model.heroIsRecolorable &&
        colorName !== model.heroNativeColor
      ) {
        setViewMode('side');
      }
    },
    [activeModelKey, viewMode]
  );

  const handleToggleAddon = useCallback((addonId: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      if (next.has(addonId)) {
        next.delete(addonId);
      } else {
        next.add(addonId);
      }
      return next;
    });
  }, []);

  const handleRemoveAddon = useCallback((addonId: string) => {
    setSelectedAddons((prev) => {
      const next = new Set(prev);
      next.delete(addonId);
      return next;
    });
  }, []);

  const handleResetAddons = useCallback(() => {
    setSelectedAddons(new Set());
    showToast('Optional accessories cleared.');
  }, [showToast]);

  const handleCopyRef = useCallback(
    (refCode: string) => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(refCode)
          .then(() => showToast(`Copied ${refCode} to clipboard.`))
          .catch(() => showToast(`Reference code: ${refCode}`));
      } else {
        showToast(`Reference code: ${refCode}`);
      }
    },
    [showToast]
  );

  const handleSaveConfig = useCallback(() => {
    const refCode = generateBookingRef('MS-SPEC');
    const record: SavedBuildRecord = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      refCode,
      type: 'saved',
      createdAt: new Date().toISOString(),
      modelKey: activeModel.key,
      modelName: activeModel.name,
      trimId: activeTrim.id,
      trimName: activeTrim.name,
      color: activeColor,
      addonIds: selectedAddonItems.map((a) => a.id),
      addonNames: selectedAddonItems.map((a) => a.name),
      basePrice: activeTrim.price,
      addonsTotal,
      grandTotal,
    };
    persistBuilds([record, ...savedBuilds].slice(0, 20));
    handleCopyRef(refCode);
  }, [
    activeModel,
    activeTrim,
    activeColor,
    selectedAddonItems,
    addonsTotal,
    grandTotal,
    savedBuilds,
    persistBuilds,
    handleCopyRef,
  ]);

  const handleSubmitReservation = useCallback(
    (customer: {
      fullName: string;
      phone: string;
      email: string;
      studioCity: string;
    }) => {
      const refCode = generateBookingRef('MS-NEXA');
      const record: SavedBuildRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        refCode,
        type: 'reservation',
        createdAt: new Date().toISOString(),
        modelKey: activeModel.key,
        modelName: activeModel.name,
        trimId: activeTrim.id,
        trimName: activeTrim.name,
        color: activeColor,
        addonIds: selectedAddonItems.map((a) => a.id),
        addonNames: selectedAddonItems.map((a) => a.name),
        basePrice: activeTrim.price,
        addonsTotal,
        grandTotal,
        customer,
      };
      setLatestReservation(record);
      persistBuilds([record, ...savedBuilds].slice(0, 20));
      showToast(`Build reserved — ${refCode}`);
      return record;
    },
    [
      activeModel,
      activeTrim,
      activeColor,
      selectedAddonItems,
      addonsTotal,
      grandTotal,
      savedBuilds,
      persistBuilds,
      showToast,
    ]
  );

  const handleLoadBuild = useCallback(
    (record: SavedBuildRecord) => {
      setActiveModelKey(record.modelKey);
      setActiveTrimId(record.trimId);
      setActiveColor(record.color);
      setSelectedAddons(new Set(record.addonIds));
      if (record.type === 'reservation') {
        setLatestReservation(record);
      }
      setDrawerOpen(false);
      showToast(`Restored ${record.refCode}`);
    },
    [showToast]
  );

  const handleDeleteBuild = useCallback(
    (id: string) => {
      const next = savedBuilds.filter((b) => b.id !== id);
      persistBuilds(next);
      if (latestReservation?.id === id) {
        setLatestReservation(null);
      }
      showToast('Removed saved specification.');
    },
    [savedBuilds, persistBuilds, latestReservation, showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-surface text-on-surface">
        <ShowcaseHeader
          activeModel={activeModelKey}
          onSelectModel={handleSelectModel}
          addonCount={selectedAddons.size}
          grandTotal={grandTotal}
          savedCount={savedBuilds.length}
          onOpenDrawer={() => setDrawerOpen(true)}
        />

        <main className="flex-1">
          <HeroShowcase
            model={activeModel}
            activeTrim={activeTrim}
            activeColor={activeColor}
            viewMode={viewMode}
            onSelectTrim={setActiveTrimId}
            onSelectColor={handleSelectColor}
            onChangeViewMode={setViewMode}
          />

          <SpecBlocksSection model={activeModel} />

          <AccessoriesSection
            activeModel={activeModelKey}
            selectedAddons={selectedAddons}
            addonsTotal={addonsTotal}
            onToggleAddon={handleToggleAddon}
            onResetAddons={handleResetAddons}
          />

          <BuildSummarySection
            model={activeModel}
            activeTrim={activeTrim}
            activeColor={activeColor}
            selectedAddonItems={selectedAddonItems}
            addonsTotal={addonsTotal}
            grandTotal={grandTotal}
            savedCount={savedBuilds.length}
            latestReservation={latestReservation}
            onRemoveAddon={handleRemoveAddon}
            onSaveConfig={handleSaveConfig}
            onSubmitReservation={handleSubmitReservation}
            onCopyRef={handleCopyRef}
            onOpenDrawer={() => setDrawerOpen(true)}
          />
        </main>

        {/* Minimal Swiss Footer */}
        <footer className="border-t border-outline-variant bg-surface py-6 no-print">
          <div className="max-w-7xl mx-auto px-4 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
              Maruti Suzuki India Limited · NEXA Custom Spec
            </span>
            <span className="font-mono text-xs text-on-surface-variant">
              Prices shown are Ex-Showroom New Delhi (INR)
            </span>
          </div>
        </footer>

        <SavedBuildsDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          model={activeModel}
          activeTrim={activeTrim}
          activeColor={activeColor}
          selectedAddonItems={selectedAddonItems}
          grandTotal={grandTotal}
          savedBuilds={savedBuilds}
          onLoadBuild={handleLoadBuild}
          onDeleteBuild={handleDeleteBuild}
          onCopyRef={handleCopyRef}
        />

        {/* Subtle Non-Blocking Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-50 px-4 py-3 bg-primary text-on-primary border border-primary-container rounded-sm flex items-center gap-2.5 text-xs font-mono no-print max-w-xs sm:max-w-sm"
            >
              <CheckCircle2 className="w-4 h-4 text-secondary-container shrink-0" aria-hidden="true" />
              <span>{toastMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
