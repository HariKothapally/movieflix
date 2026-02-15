import axios from 'axios';
import { getFromCache, setInCache } from './cache';

// Get the appropriate API base URL based on environment
const getApiBaseUrl = () => {
  // Use Vite's import.meta.env to access environment variables
  const apiUrl = import.meta.env.VITE_API_BASE_URL;
  
  if (apiUrl) {
    // If explicitly set in .env files, use it
    return apiUrl;
  }
  
  // Fallback: auto-detect for development (works on localhost and mobile on same network)
  const hostname = window.location.hostname;
  return `http://${hostname}:3300`;
};

export const apiClient = axios.create({
  baseURL: getApiBaseUrl(),
  timeout: 100000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// API endpoints with caching
export const api = {
  // Menu endpoints - NO CACHE (always fetch fresh - users can edit)
  getActiveMenu: () => apiClient.get('/menus/active'),
  createMenu: (data: unknown) => apiClient.post('/menus', data),
  
  // Movie endpoints - CACHED (60 minutes)
  getMoviesFiltered: async (params: { year?: number; genres?: string; minRating?: number }) => {
    // Create a unique cache key based on filter params
    const cacheKey = `movies_${JSON.stringify(params)}`;
    
    // Check cache first
    const cached = getFromCache(cacheKey);
    if (cached) {
      console.log('📦 Movies loaded from cache');
      return { data: cached };
    }
    
    // Fetch from backend if not in cache
    console.log('🌐 Fetching movies from backend...');
    const response = await apiClient.get('/movies/filter', { params });
    
    // Store in cache for 60 minutes
    setInCache(cacheKey, response.data, 60);
    return response;
  },
  
  // Theater endpoints - CACHED (60 minutes)
  getTheaters: async () => {
    const cacheKey = 'theaters';
    
    // Check cache first
    const cached = getFromCache(cacheKey);
    if (cached) {
      console.log('📦 Theaters loaded from cache');
      return { data: cached };
    }
    
    // Fetch from backend if not in cache
    console.log('🌐 Fetching theaters from backend...');
    const response = await apiClient.get('/theaters');
    
    // Store in cache for 60 minutes
    setInCache(cacheKey, response.data, 60);
    return response;
  },
  
  // Comment endpoints - CACHED (30 minutes)
  getComments: async (movieId: string) => {
    const cacheKey = `comments_${movieId}`;
    
    // Check cache first
    const cached = getFromCache(cacheKey);
    if (cached) {
      console.log('📦 Comments loaded from cache');
      return { data: cached };
    }
    
    // Fetch from backend if not in cache
    console.log('🌐 Fetching comments from backend...');
    const response = await apiClient.get(`/comments/${movieId}`);
    
    // Store in cache for 30 minutes
    setInCache(cacheKey, response.data, 30);
    return response;
  },
};
