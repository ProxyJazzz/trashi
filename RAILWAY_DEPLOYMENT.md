# Railway Deployment Guide

## Fixed Issues

1. **SQLite-specific parameter**: Removed `check_same_thread` for non-SQLite databases
2. **PORT environment variable**: Fixed Docker CMD to properly use Railway's PORT
3. **Frontend build**: Changed from `npm install --production` to `npm ci` to include devDependencies
4. **Configuration files**: Added railway.json and nixpacks.toml for both services
5. **NASA API Integration**: Fixed syntax errors and added live data validation

## NASA API Key Setup

**IMPORTANT**: Get your FREE NASA API key for live asteroid data:

1. Visit: https://api.nasa.gov/
2. Fill out the simple form (takes 30 seconds)
3. You'll receive your API key instantly via email
4. Use this key in your Railway environment variables

**Why you need it:**
- DEMO_KEY: 30 requests/hour, 50/day (very limited)
- Personal Key: 1000 requests/hour (recommended for production)

## Deployment Steps

### Backend Deployment

1. Create a new project on Railway
2. Add a new service from your GitHub repo
3. Set the root directory to `trashi/backend`
4. Add environment variables:
   - `NASA_API_KEY` (GET YOUR KEY AT https://api.nasa.gov/ - DO NOT USE DEMO_KEY)
   - `SECRET_KEY` (generate a secure key)
   - `DATABASE_URL` (Railway will provide PostgreSQL URL if you add a database)
   - `ALGORITHM=HS256`
   - `ACCESS_TOKEN_EXPIRE_MINUTES=1440`

### Frontend Deployment

1. Add another service to the same project
2. Set the root directory to `trashi/cosmic-watch-frontend`
3. Add environment variable:
   - `REACT_APP_API_URL` (your backend URL from Railway)

### Database Setup (Optional)

If you want to use PostgreSQL instead of SQLite:
1. Add PostgreSQL plugin to your Railway project
2. Railway will automatically set `DATABASE_URL`
3. Update requirements.txt to include: `psycopg2-binary==2.9.9`

## Testing NASA API Connection

After deployment, test the NASA API:
- Visit: `https://your-backend-url.railway.app/neos/test-api`
- Should return: `{"status": "success", "api_key_active": true, "data_source": "NASA NeoWs API (Live)"}`

## Important Notes

- Railway automatically detects Dockerfile and uses it for deployment
- The PORT environment variable is automatically provided by Railway
- Make sure both services are in the same project for internal networking
- Update CORS settings in backend if needed for your frontend domain
- **All asteroid data is fetched LIVE from NASA's NeoWs API**
