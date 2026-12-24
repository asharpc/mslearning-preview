import { createContext, useContext, useState } from 'react';
import { BANNERS, SPLASH_IMAGES, SPLASH_MESSAGE } from './branding.js';

// Kept apart from the student's choices, because images are large and may not fit in the browser's storage.
const KEY = 'ms-learning-app-branding';
const START = { splash: SPLASH_IMAGES.map((i) => i.id), message: SPLASH_MESSAGE, splashUploads: [], bannerUploads: [] };
const load = () => {
  try { return { ...START, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return START; }
};

const Brand = createContext(null);
export const useBrand = () => useContext(Brand);

export function BrandProvider({ children }) {
  const [brand, setBrand] = useState(load);
  const [saved, setSaved] = useState(true);
  const change = (more) => {
    const next = { ...brand, ...more };
    setBrand(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); setSaved(true); } catch { setSaved(false); }
  };
  const allSplash = [...SPLASH_IMAGES, ...brand.splashUploads];
  const value = {
    ...brand, saved, change, allSplash,
    splashImages: allSplash.filter((i) => brand.splash.includes(i.id)),
    banners: [...brand.bannerUploads, ...BANNERS],
    reset: () => change(START),
  };
  return <Brand.Provider value={value}>{children}</Brand.Provider>;
}

/** Shrinks a chosen picture so it loads fast and fits in storage. */
export async function readImage(file, maxSize) {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, maxSize / Math.max(picture.width, picture.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);
  const pen = canvas.getContext('2d');
  pen.fillStyle = '#fff';
  pen.fillRect(0, 0, canvas.width, canvas.height);
  pen.drawImage(picture, 0, 0, canvas.width, canvas.height);
  return { id: `own-${Date.now()}`, name: file.name, src: canvas.toDataURL('image/jpeg', 0.82) };
}
