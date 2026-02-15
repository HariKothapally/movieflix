# Environment Configuration Guide

## How to Configure API Endpoints

The Netflix app uses environment variables to manage API endpoints across different environments.

### Development (Default)
```bash
npm run dev
```
- **Uses:** Auto-detection via `window.location.hostname`
- **Works on:** `localhost:5173` → uses `localhost:3300` API
- **Works on:** `192.168.x.x:5173` → uses `192.168.x.x:3300` API
- **No configuration needed** - just run and test!

### Local Testing with Custom IP
If you need to force a specific IP address:

1. Edit `.env.local`:
```
VITE_API_BASE_URL=http://192.168.1.100:3300
```

2. Run dev server:
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

1. Edit `.env.production` with your production API endpoint:
```
VITE_API_BASE_URL=https://api.netflix-clone.com
```

2. Build the optimized version:
```bash
npm run build
```

3. Deploy the `dist/` folder to your hosting service (Vercel, Netlify, etc.)

### Important Notes

- **`.env.local`** - Git-ignored, use this for personal/local overrides (won't be committed)
- **`.env.development`** - Shared in repo, uses auto-detection
- **`.env.production`** - Shared in repo, set to your production API domain

### Environment Priority (Vite's order)
1. `.env.local` (always loaded, highest priority)
2. `.env.{mode}.local` (e.g., `.env.production.local`)
3. `.env.{mode}` (e.g., `.env.production`)
4. `.env` (fallback)

### Backend Setup for Production

When deploying to production, ensure your backend:
1. Is hosted at the domain in `VITE_API_BASE_URL`
2. Has CORS configured to allow requests from your frontend domain
3. Runs on the appropriate port (usually 80/443)

Example backend CORS setup:
```javascript
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```
