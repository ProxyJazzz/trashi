# NASA API Setup Guide

## Your app is configured to fetch LIVE asteroid data from NASA! 🚀

### How it works:

Your backend connects to **NASA's NeoWs (Near Earth Object Web Service) API** which provides:
- Real-time asteroid tracking data
- Close approach information
- Hazard assessments
- Orbital data
- Updated daily by NASA

### Get Your FREE API Key (Takes 30 seconds):

1. **Visit**: https://api.nasa.gov/
2. **Fill the form** with:
   - First Name
   - Last Name  
   - Email
3. **Receive your API key instantly** via email
4. **Add it to your environment**:
   - Local: Create `.env` file and add `NASA_API_KEY=your_key_here`
   - Railway: Add `NASA_API_KEY` in environment variables

### API Key Limits:

| Key Type | Hourly Limit | Daily Limit |
|----------|--------------|-------------|
| DEMO_KEY | 30 requests  | 50 requests |
| Personal Key | 1000 requests | No limit |

**Recommendation**: Always use your personal API key for production!

### Test Your Connection:

After setting up, test the API:

**Local:**
```bash
curl http://localhost:8000/neos/test-api
```

**Railway:**
```bash
curl https://your-backend-url.railway.app/neos/test-api
```

**Expected Response:**
```json
{
  "status": "success",
  "api_key_active": true,
  "api_key_type": "CUSTOM_KEY",
  "data_source": "NASA NeoWs API (Live)",
  "element_count": 25
}
```

### Endpoints Using Live NASA Data:

- `GET /neos/feed` - Get live asteroid feed (7 days by default)
- `GET /neos/feed?start_date=2024-01-01&end_date=2024-01-07` - Custom date range
- `GET /neos/test-api` - Test NASA API connection

### Data Freshness:

- NASA updates the database daily
- Your app fetches data in real-time on each request
- No caching = Always fresh data
- Includes asteroids discovered within the last 24 hours

### Troubleshooting:

**Error: "NASA API error"**
- Check your API key is set correctly
- Verify you haven't exceeded rate limits
- Ensure internet connectivity

**Warning: "Using NASA DEMO_KEY"**
- You're using the demo key with limited requests
- Get your personal key at https://api.nasa.gov/

### NASA API Documentation:

Full API docs: https://api.nasa.gov/
NeoWs specific: https://api.nasa.gov/neo/
