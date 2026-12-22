'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  MoveHorizontal,
  Pause,
  Play,
  Rotate3D,
} from 'lucide-react';
import {
  PAINT_FINISHES,
  type StudioPlate,
  type VehicleModel,
  type ViewMode,
} from '@/lib/catalog';
import {
  RecoloredStudioPlate,
  prewarmStudioFrames,
} from '@/components/RecoloredStudioPlate';

interface VehicleStudioViewerProps {
  model: VehicleModel;
  activeColor: string;
  viewMode: ViewMode;
  onChangeViewMode: (mode: ViewMode) => void;
}

const VIEW_TABS: Array<{ id: ViewMode; label: string }> = [
  { id: 'hero', label: '3/4 Front' },
  { id: 'front', label: 'Front' },
  { id: 'side', label: 'Side' },
  { id: 'back', label: 'Back' },
  { id: 'spin360', label: '360°' },
];

export function VehicleStudioViewer({
  model,
  activeColor,
  viewMode,
  onChangeViewMode,
}: VehicleStudioViewerProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isAutoRotating, setIsAutoRotating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartXRef = useRef<number | null>(null);
  const dragStartIndexRef = useRef<number>(0);

  const activePaintObj =
    PAINT_FINISHES.find((f) => f.name === activeColor) ?? PAINT_FINISHES[0];

  // For models where the hero 3/4 plate is native non-red, keep 360° spin plates
  // color-consistent when the user views a non-native finish color.
  const spinPlates = useMemo<StudioPlate[]>(() => {
    const hasCustomColor = activeColor !== model.heroNativeColor;
    const filtered = model.spin360Plates.filter(
      (p) => p.isRecolorable || !hasCustomColor
    );
    return filtered.length > 0 ? filtered : model.spin360Plates;
  }, [model.spin360Plates, model.heroNativeColor, activeColor]);

  const safeFrameIndex = frameIndex % spinPlates.length;
  const activeSpinPlate = spinPlates[safeFrameIndex] ?? spinPlates[0];

  // Pre-warm front + side + rear + 360° finish plates in background for instantaneous switching & dragging
  useEffect(() => {
    const framesToWarm = [
      { src: model.frontPlate.image.src, isRecolorable: model.frontPlate.isRecolorable },
      { src: model.sidePlate.image.src, isRecolorable: model.sidePlate.isRecolorable },
      { src: model.rearPlate.image.src, isRecolorable: model.rearPlate.isRecolorable },
      { src: model.image.src, isRecolorable: model.heroIsRecolorable },
      ...model.spin360Plates.map((p) => ({
        src: p.image.src,
        isRecolorable: p.isRecolorable,
      })),
    ];
    prewarmStudioFrames(framesToWarm, activeColor);
  }, [model, activeColor]);

  // Auto-rotate timer when playing in 360° mode
  useEffect(() => {
    if (viewMode !== 'spin360' || !isAutoRotating || isDragging) return;
    const timer = window.setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % spinPlates.length);
    }, 900);
    return () => window.clearInterval(timer);
  }, [viewMode, isAutoRotating, isDragging, spinPlates.length]);

  const handleStepFrame = useCallback(
    (delta: number) => {
      setIsAutoRotating(false);
      setFrameIndex((prev) => {
        const len = spinPlates.length;
        return (prev + delta + len) % len;
      });
    },
    [spinPlates.length]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'spin360') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    setIsAutoRotating(false);
    dragStartXRef.current = e.clientX;
    dragStartIndexRef.current = safeFrameIndex;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (viewMode !== 'spin360' || !isDragging || dragStartXRef.current === null) {
      return;
    }
    const dx = e.clientX - dragStartXRef.current;
    const pixelsPerFrame = Math.max(48, 300 / spinPlates.length);
    const stepOffset = Math.round(dx / pixelsPerFrame);
    if (stepOffset !== 0) {
      const len = spinPlates.length;
      const next = ((dragStartIndexRef.current - stepOffset) % len + len) % len;
      setFrameIndex(next);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragStartXRef.current = null;
  };

  const handleSwitchMode = (mode: ViewMode) => {
    if (mode !== 'spin360') {
      setIsAutoRotating(false);
    }
    onChangeViewMode(mode);
  };

  // Resolve active plate to render based on current viewMode
  const activePlate =
    viewMode === 'front'
      ? model.frontPlate
      : viewMode === 'side'
        ? model.sidePlate
        : viewMode === 'back'
          ? model.rearPlate
          : viewMode === 'spin360'
            ? activeSpinPlate
            : {
                id: `${model.key}-hero`,
                angleDeg: 35,
                label: '3/4 Front',
                caption: model.caption,
                image: model.image,
                imageAlt: model.imageAlt,
                isRecolorable: model.heroIsRecolorable,
                mirrorX: false,
              };

  const showNativeNotice =
    viewMode === 'hero' &&
    !model.heroIsRecolorable &&
    activeColor !== model.heroNativeColor;

  return (
    <div className="relative bg-surface-lowest border border-outline-variant overflow-hidden flex-1 flex flex-col">
      {/* Compact Top View Switcher Bar */}
      <div className="border-b border-outline-variant px-3 sm:px-4 py-2 bg-surface-low flex flex-wrap items-center justify-between gap-2">
        <div
          role="tablist"
          aria-label="Vehicle studio camera views"
          className="flex items-center gap-1 overflow-x-auto max-w-full"
        >
          {VIEW_TABS.map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleSwitchMode(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm font-mono text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container'
                }`}
              >
                {tab.id === 'spin360' && (
                  <Rotate3D className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                )}
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Active Finish Indicator */}
        <div className="flex items-center gap-2 font-mono text-xs text-on-surface-variant">
          <span
            className="inline-block w-2.5 h-2.5 rounded-full border border-outline-variant shrink-0"
            style={{ backgroundColor: activePaintObj.hex }}
            aria-hidden="true"
          />
          <span className="truncate max-w-[140px] sm:max-w-none text-on-surface font-medium">
            {activeColor}
          </span>
          {activePlate.isRecolorable && (
            <span className="hidden sm:inline text-on-surface-variant">
              · Live Finish
            </span>
          )}
        </div>
      </div>

      {/* Main Studio Viewport */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{ touchAction: viewMode === 'spin360' ? 'pan-y' : 'auto' }}
        className={`relative w-full aspect-video lg:flex-1 lg:min-h-[340px] bg-surface-low overflow-hidden ${
          viewMode === 'spin360'
            ? isDragging
              ? 'cursor-grabbing'
              : 'cursor-grab'
            : ''
        }`}
      >
        <RecoloredStudioPlate
          image={activePlate.image}
          alt={activePlate.imageAlt}
          finishColor={activeColor}
          isRecolorable={activePlate.isRecolorable}
          mirrorX={activePlate.mirrorX}
        />

        {/* Subtle non-intrusive drag cue in 360° mode */}
        {viewMode === 'spin360' && (
          <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 bg-surface-lowest/90 border border-outline-variant flex items-center gap-1.5 font-mono text-[11px] text-on-surface tabular-nums">
            <MoveHorizontal className="w-3.5 h-3.5 text-secondary shrink-0" aria-hidden="true" />
            <span>{activePlate.angleDeg}° · Drag to Spin</span>
          </div>
        )}
      </div>

      {/* 360° Turntable Scrubber & Angle Controls */}
      {viewMode === 'spin360' && (
        <div className="border-t border-outline-variant px-3 sm:px-4 py-2.5 bg-surface-lowest flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleStepFrame(-1)}
              aria-label="Rotate left"
              className="p-1.5 border border-outline-variant bg-surface-lowest hover:border-primary text-on-surface rounded-sm transition-colors"
            >
              <ChevronLeft className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsAutoRotating((prev) => !prev)}
              aria-pressed={isAutoRotating}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 border rounded-sm font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                isAutoRotating
                  ? 'border-secondary bg-secondary text-on-secondary'
                  : 'border-outline-variant bg-surface-lowest text-on-surface hover:border-primary'
              }`}
            >
              {isAutoRotating ? (
                <>
                  <Pause className="w-3 h-3" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" aria-hidden="true" />
                  Auto-Spin
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleStepFrame(1)}
              aria-label="Rotate right"
              className="p-1.5 border border-outline-variant bg-surface-lowest hover:border-primary text-on-surface rounded-sm transition-colors"
            >
              <ChevronRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <div className="flex items-center gap-1 overflow-x-auto">
            {spinPlates.map((plate, idx) => {
              const selected = idx === safeFrameIndex;
              return (
                <button
                  key={plate.id}
                  type="button"
                  onClick={() => {
                    setIsAutoRotating(false);
                    setFrameIndex(idx);
                  }}
                  aria-pressed={selected}
                  className={`px-2 py-1 font-mono text-[11px] rounded-sm whitespace-nowrap transition-colors ${
                    selected
                      ? 'bg-surface-high text-on-surface font-semibold border border-outline'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-low border border-transparent'
                  }`}
                >
                  {plate.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Studio Plate Caption Bar */}
      <div className="border-t border-outline-variant px-4 py-2.5 bg-surface-low flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wide">
          {activePlate.caption}
        </span>

        {showNativeNotice ? (
          <button
            type="button"
            onClick={() => handleSwitchMode('side')}
            className="font-mono text-xs font-medium text-secondary hover:underline whitespace-nowrap"
          >
            View {activeColor} on Side Profile
          </button>
        ) : (
          <span className="font-mono text-xs text-on-surface uppercase tracking-wide tabular-nums">
            India Spec MY26
          </span>
        )}
      </div>
    </div>
  );
}
