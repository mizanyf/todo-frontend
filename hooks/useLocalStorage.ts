'use client';

import { useSyncExternalStore, useCallback } from 'react';

// Subscribe listener untuk event storage
function subscribe(callback: () => void) {
  window.addEventListener('storage', callback);
  window.addEventListener('local-storage-update', callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener('local-storage-update', callback);
  };
}

// Custom hook useLocalStorage
export function useLocalStorage<T>(key: string, initialValue: T) {
  // Snapshot untuk client
  const getSnapshot = (): string => {
    try {
      const item = window.localStorage.getItem(key);
      return item !== null ? item : JSON.stringify(initialValue);
    } catch {
      return JSON.stringify(initialValue);
    }
  };

  // Snapshot untuk server (fallback)
  const getServerSnapshot = (): string => {
    return JSON.stringify(initialValue);
  };

  // Ambil state dari external store (localStorage) secara tersinkronisasi
  const rawValue = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const storedValue: T = JSON.parse(rawValue);

  // Setter untuk menyimpan perubahan ke localStorage
  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const item = window.localStorage.getItem(key);
        const current: T = item !== null ? JSON.parse(item) : initialValue;
        const nextValue = value instanceof Function ? value(current) : value;

        window.localStorage.setItem(key, JSON.stringify(nextValue));
        // Memicu event agar useSyncExternalStore tahu ada perubahan
        window.dispatchEvent(new Event('local-storage-update'));
      } catch (error) {
        console.warn(`Gagal menyimpan ke localStorage untuk key "${key}":`, error);
      }
    },
    [key, initialValue]
  );

  return [storedValue, setValue] as const;
}
