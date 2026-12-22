'use client';

import { useEffect, useState } from 'react';
import type { StaticImageData } from 'next/image';

interface RecoloredStudioPlateProps {
  image: StaticImageData;
  alt: string;
  finishColor: string;
  isRecolorable: boolean;
  mirrorX?: boolean;
  className?: string;
}

interface CachedPixels {
  width: number;
  height: number;
  pixels: Uint8ClampedArray;
}

// Global caches keep 360° drag rotation instantaneous across all angles & colors
const sourcePixelCache = new Map<string, CachedPixels>();
const renderedFinishCache = new Map<string, string>();

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Losslessly recolors high-chroma crimson automotive paint panels on a neutral
 * studio cyclorama while keeping walls, floor, glass, chrome, matte-black
 * cladding, wheels, tires, and amber blinkers completely untouched.
 */
function applyFinishTransform(
  srcData: Uint8ClampedArray,
  outData: Uint8ClampedArray,
  finishColor: string
) {
  const len = srcData.length;

  for (let i = 0; i < len; i += 4) {
    const r = srcData[i];
    const g = srcData[i + 1];
    const b = srcData[i + 2];
    const a = srcData[i + 3];

    const maxGB = g > b ? g : b;
    const minGB = g < b ? g : b;
    const rawChroma = r - maxGB;

    if (rawChroma <= 12 || r <= 14) {
      outData[i] = r;
      outData[i + 1] = g;
      outData[i + 2] = b;
      outData[i + 3] = a;
      continue;
    }

    const relRed = rawChroma / Math.max(24, r);
    const absMask = smoothstep(13, 40, rawChroma);
    const relMask = smoothstep(0.15, 0.34, relRed);
    const lumaMask = smoothstep(14, 34, r);

    // Protect warm amber/orange side indicators from paint recoloring
    const amberExclude =
      g > b + 24 && g > 70
        ? smoothstep(24, 58, g - b) * smoothstep(70, 128, g)
        : 0;

    const mask = Math.min(absMask, relMask) * lumaMask * (1 - amberExclude * 0.92);

    if (mask <= 0.004) {
      outData[i] = r;
      outData[i + 1] = g;
      outData[i + 2] = b;
      outData[i + 3] = a;
      continue;
    }

    const srcL = (0.36 * r + 0.44 * g + 0.20 * b) / 255;
    const spec = smoothstep(0.32, 0.84, minGB / 255);
    const microHighlight =
      smoothstep(0.68, 0.96, r / 255) * smoothstep(0.18, 0.55, minGB / 255);

    let tr = r;
    let tg = g;
    let tb = b;

    if (finishColor === 'Pearl Arctic White') {
      const base = clamp(0.56 + srcL * 0.58 + spec * 0.26, 0.38, 0.99);
      tr = base * 246;
      tg = base * 247;
      tb = clamp(base * 250 + 2, 0, 255);
    } else if (finishColor === 'Bluish Black') {
      const gloss = clamp(srcL * 0.24, 0, 0.28);
      const clearcoat = spec * 0.72 + microHighlight * 0.22;
      tr = clamp((0.04 + gloss) * 218 + clearcoat * 228, 8, 252);
      tg = clamp((0.055 + gloss) * 226 + clearcoat * 234, 10, 253);
      tb = clamp((0.085 + gloss * 1.12) * 245 + clearcoat * 242, 16, 255);
    } else if (finishColor === 'Granite Gray') {
      const body = clamp(0.15 + srcL * 0.50, 0.12, 0.62);
      const clearcoat = spec * 0.56 + microHighlight * 0.18;
      tr = clamp(body * 232 + clearcoat * 195, 28, 250);
      tg = clamp(body * 235 + clearcoat * 198, 30, 251);
      tb = clamp(body * 242 + clearcoat * 205, 34, 253);
    }

    outData[i] = Math.round(r + (tr - r) * mask);
    outData[i + 1] = Math.round(g + (tg - g) * mask);
    outData[i + 2] = Math.round(b + (tb - b) * mask);
    outData[i + 3] = a;
  }
}

function loadSourcePixels(srcUrl: string): Promise<CachedPixels> {
  const existing = sourcePixelCache.get(srcUrl);
  if (existing) return Promise.resolve(existing);

  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const scale = img.naturalWidth > 1280 ? 1280 / img.naturalWidth : 1;
      const width = Math.max(1, Math.round(img.naturalWidth * scale));
      const height = Math.max(1, Math.round(img.naturalHeight * scale));

      const off = document.createElement('canvas');
      off.width = width;
      off.height = height;
      const ctx = off.getContext('2d', { willReadFrequently: true });
      if (!ctx) {
        reject(new Error('Canvas context unavailable'));
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const data = ctx.getImageData(0, 0, width, height);
      const entry: CachedPixels = {
        width,
        height,
        pixels: new Uint8ClampedArray(data.data),
      };
      sourcePixelCache.set(srcUrl, entry);
      resolve(entry);
    };
    img.onerror = () => reject(new Error(`Failed to load ${srcUrl}`));
    img.src = srcUrl;
  });
}

function getOrRenderFinishUrl(srcUrl: string, finishColor: string): Promise<string> {
  const key = `${srcUrl}|${finishColor}`;
  const cached = renderedFinishCache.get(key);
  if (cached) return Promise.resolve(cached);

  return loadSourcePixels(srcUrl).then(({ width, height, pixels }) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return srcUrl;

    const output = ctx.createImageData(width, height);
    applyFinishTransform(pixels, output.data, finishColor);
    ctx.putImageData(output, 0, 0);

    const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
    renderedFinishCache.set(key, dataUrl);
    return dataUrl;
  });
}

export function RecoloredStudioPlate({
  image,
  alt,
  finishColor,
  isRecolorable,
  mirrorX = false,
  className = '',
}: RecoloredStudioPlateProps) {
  const needsRecolor = isRecolorable && finishColor !== 'Sizzling Red';
  const cacheKey = `${image.src}|${finishColor}`;
  const cachedImmediate = needsRecolor ? renderedFinishCache.get(cacheKey) : image.src;
  const [resolvedEntry, setResolvedEntry] = useState<{ key: string; url: string } | null>(
    cachedImmediate ? { key: cacheKey, url: cachedImmediate } : null
  );

  useEffect(() => {
    if (!needsRecolor) return;
    if (renderedFinishCache.has(cacheKey)) return;

    let cancelled = false;
    getOrRenderFinishUrl(image.src, finishColor)
      .then((url) => {
        if (!cancelled) {
          setResolvedEntry({ key: cacheKey, url });
        }
      })
      .catch(() => {
        // Keep base image cleanly displayed on failure
      });

    return () => {
      cancelled = true;
    };
  }, [image.src, finishColor, needsRecolor, cacheKey]);

  const activeUrl = needsRecolor
    ? cachedImmediate ?? (resolvedEntry?.key === cacheKey ? resolvedEntry.url : image.src)
    : image.src;

  const isLoadingTint = needsRecolor && activeUrl === image.src;
  const flipClass = mirrorX ? 'scale-x-[-1]' : '';

  return (
    <div className={`relative w-full h-full bg-surface-low overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={activeUrl}
        alt={needsRecolor ? `${alt} in ${finishColor}` : alt}
        draggable={false}
        referrerPolicy="no-referrer"
        className={`w-full h-full object-cover object-center select-none transition-opacity duration-150 ${flipClass} ${
          isLoadingTint ? 'opacity-80' : 'opacity-100'
        }`}
      />
    </div>
  );
}

/** Pre-warms finish renders in the background for instant zero-lag 360° scrubbing */
export function prewarmStudioFrames(
  frames: Array<{ src: string; isRecolorable: boolean }>,
  finishColor: string
) {
  if (typeof window === 'undefined' || finishColor === 'Sizzling Red') return;
  for (const frame of frames) {
    if (frame.isRecolorable && !renderedFinishCache.has(`${frame.src}|${finishColor}`)) {
      getOrRenderFinishUrl(frame.src, finishColor).catch(() => {});
    }
  }
}
