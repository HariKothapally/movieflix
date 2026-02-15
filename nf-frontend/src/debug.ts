import { clearAllCache, clearCache } from './services/cache';

// Expose cache functions globally for debugging/manual clearing in browser console
declare global {
  interface Window {
    clearCache: (key?: string) => void;
  }
}

window.clearCache = (key?: string) => {
  if (key) {
    clearCache(key);
    console.log(`✅ Cleared cache for: ${key}`);
  } else {
    clearAllCache();
    console.log('✅ Cleared all Netflix cache');
  }
};

export {};
