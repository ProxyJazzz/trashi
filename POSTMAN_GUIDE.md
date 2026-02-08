# Postman Collection Setup Guide 📮

## Quick Import

### Step 1: Import Collection
1. Open Postman
2. Click **Import** button (top left)
3. Select `Cosmic_Watch_Postman_Collection.json`
4. Click **Import**

### Step 2: Import Environment (Optional)
1. Click **Import** again
2. Select `Cosmic_Watch_Environment.postman_environment.json`
3. Click **Import**
4. Select the environment from dropdown (top right)

---

## Collection Structure

### 📁 Health Check
- **Root** - Test API is running
- **Health** - Health check endpoint

### 📁 Authentication
- **Register** - Create new user account
  - Auto-saves token to collection variable
- **Login** - Login existing user
  - Auto-saves token to collection variable
- **Get Profile** - Get current user info
  - Requires authentication

### 📁 Asteroids (NEOs)
- **Test NASA API** - Verify NASA API connection
- **Get NEO Feed (Default)** - Get 7 days of asteroid data
- **Get NEO Feed (Custom)** - Get custom date range

### 📁 Alerts & Watchlist
- **Add to Watchlist** - Add asteroid to watchlist
  - Requires authentication
- **Get Watchlist** - View your watchlist
  - Requires authentication
- **Get Upcoming Alerts** - Get alerts for watched asteroids
  - Requires authentication

---

## Environment Variables

### Collection Variables (Auto-configured):
- `base_url`: `http://localhost:8000` (change for production)
- `access_token`: Auto-populated after login/register
- `nasa_api_key`: `CDiSpUabKHh422hTnBfsybfIjiHx5Z1lR6wcuzLK`

### To Change Base URL:
1. Click on collection name
2. Go to **Variables** tab
3. Update `base_url` value
4. Examples:
   - Local: `http://localhost:8000`
   - Render: `https://your-app.onrender.com`
   - Railway: `https://your-app.railway.app`

---

## Testing Workflow

### 1. Start with Health Check
```
GET / or GET /health
```
Verify API is running

### 2. Register or Login
```
POST /auth/register
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```
Token is automatically saved!

### 3. Test NASA API
```
GET /neos/test-api
```
Verify NASA API key is working

### 4. Get Asteroid Data
```
GET /neos/feed
```
Get live asteroid data from NASA

### 5. Add to Watchlist
```
POST /alerts/watchlist
{
  "asteroid_id": "3542519",
  "asteroid_name": "(2010 PK9)",
  "alert_distance_km": 10000000
}
```

### 6. Check Alerts
```
GET /alerts/upcoming
```
Get alerts for your watched asteroids

---

## Authentication

All protected endpoints require Bearer token:
```
Authorization: Bearer {{access_token}}
```

The token is automatically added after login/register!

---

## Sample Requests

### Register New User
```json
POST /auth/register
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "securepass123"
}
```

### Get Asteroids for Specific Date
```
GET /neos/feed?start_date=2024-01-01&end_date=2024-01-07
```

### Add Asteroid to Watchlist
```json
POST /alerts/watchlist
{
  "asteroid_id": "3542519",
  "asteroid_name": "(2010 PK9)",
  "alert_distance_km": 5000000
}
```

---

## Response Examples

### Successful Login
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer"
}
```

### NASA API Test
```json
{
  "status": "success",
  "api_key_active": true,
  "api_key_type": "CUSTOM_KEY",
  "data_source": "NASA NeoWs API (Live)",
  "element_count": 25
}
```

### Asteroid Feed
```json
{
  "count": 15,
  "asteroids": [
    {
      "id": "3542519",
      "name": "(2010 PK9)",
      "diameter_m": 250.5,
      "velocity_kmh": "45000.123",
      "is_hazardous": false,
      "distance_km": "8500000.5",
      "approach_date": "2024-01-15",
      "risk_score": 35,
      "risk_category": "MODERATE"
    }
  ]
}
```

---

## Tips

1. **Auto-save tokens**: Login/Register requests automatically save tokens
2. **Test order**: Run Health Check → Register → Test NASA API → Get Feed
3. **Date format**: Use YYYY-MM-DD for date parameters
4. **Token expiry**: Tokens expire after 1440 minutes (24 hours)
5. **NASA API limits**: 1000 requests/hour with your API key

---

## Troubleshooting

### "Unauthorized" Error
- Run Login/Register request first
- Check token is saved in collection variables
- Token might be expired (login again)

### "NASA API error"
- Check `nasa_api_key` variable is set
- Verify internet connection
- Check NASA API status: https://api.nasa.gov/

### Connection Refused
- Ensure backend is running
- Check `base_url` is correct
- Verify port number (default: 8000)

---

## Production Deployment

When deploying to production:

1. Update `base_url` in collection variables
2. Use environment-specific variables
3. Keep tokens secure (don't share collection with saved tokens)
4. Consider using Postman Environments for dev/staging/prod

---

## API Documentation

Interactive API docs available at:
- Swagger UI: `http://localhost:8000/docs`
- ReDoc: `http://localhost:8000/redoc`
