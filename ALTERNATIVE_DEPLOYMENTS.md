# Alternative Deployment Solutions 🚀

## Railway Issues? Try These Alternatives:

---

## 1. ✅ Render.com (RECOMMENDED - FREE TIER)

### Backend Deployment:
1. Go to https://render.com
2. Sign up/Login with GitHub
3. Click "New +" → "Web Service"
4. Connect your GitHub repo
5. Configure:
   - **Name**: `cosmic-watch-backend`
   - **Root Directory**: `trashi/backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add Environment Variables:
   ```
   NASA_API_KEY=CDiSpUabKHh422hTnBfsybfIjiHx5Z1lR6wcuzLK
   SECRET_KEY=your-secret-key-here
   DATABASE_URL=sqlite:///./asteroid.db
   ALGORITHM=HS256
   ACCESS_TOKEN_EXPIRE_MINUTES=1440
   ```
7. Click "Create Web Service"

### Frontend Deployment:
1. Click "New +" → "Static Site"
2. Connect same repo
3. Configure:
   - **Name**: `cosmic-watch-frontend`
   - **Root Directory**: `trashi/cosmic-watch-frontend`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `build`
4. Add Environment Variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```
5. Click "Create Static Site"

**Pros**: Free tier, auto-deploy on push, easy setup
**Cons**: Spins down after inactivity (free tier)

---

## 2. ✅ Vercel (Frontend) + Render (Backend)

### Backend on Render (same as above)

### Frontend on Vercel:
1. Go to https://vercel.com
2. Import your GitHub repo
3. Configure:
   - **Framework Preset**: Create React App
   - **Root Directory**: `trashi/cosmic-watch-frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
4. Add Environment Variable:
   ```
   REACT_APP_API_URL=https://your-backend-url.onrender.com
   ```
5. Deploy

**Pros**: Blazing fast frontend, free SSL
**Cons**: Need two platforms

---

## 3. ✅ Heroku (Classic Solution)

### Backend:
```bash
cd trashi/backend
heroku login
heroku create cosmic-watch-backend
heroku config:set NASA_API_KEY=CDiSpUabKHh422hTnBfsybfIjiHx5Z1lR6wcuzLK
heroku config:set SECRET_KEY=your-secret-key
git subtree push --prefix trashi/backend heroku main
```

### Frontend:
```bash
cd trashi/cosmic-watch-frontend
heroku create cosmic-watch-frontend
heroku config:set REACT_APP_API_URL=https://cosmic-watch-backend.herokuapp.com
heroku buildpacks:set mars/create-react-app
git subtree push --prefix trashi/cosmic-watch-frontend heroku main
```

**Pros**: Reliable, well-documented
**Cons**: No free tier anymore (paid only)

---

## 4. ✅ Fly.io (Modern Alternative)

### Install Fly CLI:
```bash
# Windows
powershell -Command "iwr https://fly.io/install.ps1 -useb | iex"
```

### Backend:
```bash
cd trashi/backend
fly launch --name cosmic-watch-backend
fly secrets set NASA_API_KEY=CDiSpUabKHh422hTnBfsybfIjiHx5Z1lR6wcuzLK
fly secrets set SECRET_KEY=your-secret-key
fly deploy
```

### Frontend:
```bash
cd trashi/cosmic-watch-frontend
fly launch --name cosmic-watch-frontend
fly secrets set REACT_APP_API_URL=https://cosmic-watch-backend.fly.dev
fly deploy
```

**Pros**: Free tier, fast, global CDN
**Cons**: Requires CLI installation

---

## 5. ✅ Local Deployment (Quick Test)

### Using Python directly:
```bash
cd trashi/backend
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend:
```bash
cd trashi/cosmic-watch-frontend
npm install
npm start
```

**Access**: 
- Backend: http://localhost:8000
- Frontend: http://localhost:3000

---

## 6. ✅ PythonAnywhere (Backend Only)

1. Sign up at https://www.pythonanywhere.com
2. Upload your backend code
3. Create a new web app (Flask/Django)
4. Configure WSGI file for FastAPI
5. Set environment variables in web app settings

**Pros**: Python-focused, free tier
**Cons**: Limited resources on free tier

---

## 7. ✅ Netlify (Frontend) + Any Backend

### Frontend on Netlify:
1. Go to https://netlify.com
2. Drag & drop your `cosmic-watch-frontend` folder
3. Or connect GitHub repo
4. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `build`
5. Add Environment Variable:
   ```
   REACT_APP_API_URL=your-backend-url
   ```

**Pros**: Super easy, instant deploys
**Cons**: Frontend only

---

## 🎯 RECOMMENDED SOLUTION: Render.com

**Why Render?**
- ✅ Free tier available
- ✅ Auto-deploy from GitHub
- ✅ Easy environment variables
- ✅ Built-in SSL
- ✅ No credit card required
- ✅ Supports both frontend & backend

---

## 📝 Postman Collection

Import `Cosmic_Watch_Postman_Collection.json` into Postman:

1. Open Postman
2. Click "Import"
3. Select the JSON file
4. Update collection variables:
   - `base_url`: Your deployed backend URL
   - `nasa_api_key`: Already set

### Environment Variables in Collection:
- `base_url`: http://localhost:8000 (change to your deployed URL)
- `access_token`: Auto-populated after login
- `nasa_api_key`: CDiSpUabKHh422hTnBfsybfIjiHx5Z1lR6wcuzLK

---

## 🔧 Troubleshooting Railway

If you still want to use Railway:

1. **Check Logs**: Railway Dashboard → Service → Logs
2. **Common Issues**:
   - Port binding: Ensure using `$PORT` variable
   - Build failures: Check requirements.txt
   - Database: Use Railway PostgreSQL plugin
3. **Root Directory**: Must be set correctly (`trashi/backend` or `trashi/cosmic-watch-frontend`)
4. **Environment Variables**: All must be set before deployment

---

## 📞 Need Help?

Check deployment logs for specific errors and share them for targeted solutions.
