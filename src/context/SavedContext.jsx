import { createContext, useContext, useState, useCallback } from 'react';
import { getSavedPropertyIds, saveSavedPropertyIds } from '../data/demoStore.js';

const SavedContext = createContext(null);

export function SavedProvider({ children }) {
  const [savedIds, setSavedIds] = useState(() => getSavedPropertyIds());

  const toggleSaved = useCallback((id) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      saveSavedPropertyIds(next);
      return next;
    });
  }, []);

  const isSaved = useCallback((id) => savedIds.includes(id), [savedIds]);

  return (
    <SavedContext.Provider value={{ savedIds, count: savedIds.length, toggleSaved, isSaved }}>
      {children}
    </SavedContext.Provider>
  );
}

export function useSaved() {
  const ctx = useContext(SavedContext);
  if (!ctx) throw new Error('useSaved must be used inside SavedProvider');
  return ctx;
}
