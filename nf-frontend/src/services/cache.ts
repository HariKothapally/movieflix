// Local storage caching utility with TTL (time-to-live)

interface CacheEntry<T> {
  data: T;
  timestamp: number;
  ttl: number; // milliseconds
}

const CACHE_PREFIX = 'netflix_cache_';

/**
 * Get data from cache if it exists and hasn't expired
 */
export function getFromCache<T>(key: string): T | null {
  try {
    const cached = localStorage.getItem(CACHE_PREFIX + key);
    if (!cached) return null;

    const entry: CacheEntry<T> = JSON.parse(cached);
    const now = Date.now();
    const age = now - entry.timestamp;

    // Check if cache has expired
    if (age > entry.ttl) {
      localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }

    return entry.data;
  } catch (error) {
    console.warn(`Failed to read cache for key: ${key}`, error);
    return null;
  }
}

/**
 * Store data in cache with TTL
 * @param key - Cache key
 * @param data - Data to store
 * @param ttlMinutes - Time-to-live in minutes (default: 30 minutes)
 */
export function setInCache<T>(key: string, data: T, ttlMinutes = 30): void {
  try {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
      ttl: ttlMinutes * 60 * 1000, // convert minutes to milliseconds
    };
    localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch (error) {
    console.warn(`Failed to write cache for key: ${key}`, error);
  }
}

/**
 * Clear cache for a specific key
 */
export function clearCache(key: string): void {
  localStorage.removeItem(CACHE_PREFIX + key);
}

/**
 * Clear all Netflix cache
 */
export function clearAllCache(): void {
  Object.keys(localStorage)
    .filter((key) => key.startsWith(CACHE_PREFIX))
    .forEach((key) => localStorage.removeItem(key));
}
