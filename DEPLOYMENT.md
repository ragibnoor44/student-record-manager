# Deployment Guide — Student Record Manager 🚀

## Step 1: Setup MongoDB Atlas (Free Cloud Database)

1. Go to [https://www.mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up / Log in
3. Click **"Build a Cluster"** → Select **FREE Shared Cluster**
4. Choose region (e.g., Mumbai for India)
5. Click **"Create Cluster"**
6. Go to **Database Access** → Add a user with password
7. Go to **Network Access** → Click **"Allow Access from Anywhere"** (0.0.0.0/0)
8. Go to **Databases** → Click **"Connect"** → **"Connect your application"**
9. Copy the connection string:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/studentDB?retryWrites=true&w=majority
   ```

---

## Step 2: Push Code to GitHub

```bash
cd student-record-manager

# Initialize git
git init
git add .
git commit -m "Initial commit - Student Record Manager"

# Create repo on GitHub, then:
git remote add origin https://github.com/<your-username>/student-record-manager.git
git branch -M main
git push -u origin main
```

---

## Step 3: Deploy Backend on Render (Free)

1. Go to [https://render.com](https://render.com) → Sign up with GitHub
2. Click **"New" → "Web Service"**
3. Connect your GitHub repo
4. Configure:
   - **Name**: `student-record-manager-api`
   - **Root Directory**: `backend`
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
5. Add **Environment Variables**:
   - `PORT` = `5000`
   - `MONGO_URI` = `<your-atlas-connection-string>`
6. Click **"Create Web Service"**
7. Wait for deployment — note the URL: `https://student-record-manager-api.onrender.com`

---

## Step 4: Deploy Frontend on Vercel (Free)

1. Go to [https://vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **"New Project"** → Import your GitHub repo
3. Configure:
   - **Root Directory**: `frontend`
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add **Environment Variable**:
   - `VITE_API_URL` = `https://student-record-manager-api.onrender.com/api`
5. Click **"Deploy"**
6. Your app is live at: `https://student-record-manager.vercel.app`

---

## Step 5: Test Live App

1. Open your Vercel URL
2. Try adding a student
3. Check dashboard stats
4. Test search and filters
5. Edit and delete a student

---

## Alternative: Deploy Both on Render

If you want everything on Render:

### Frontend as Static Site:
1. Render → **"New" → "Static Site"**
2. Root Directory: `frontend`
3. Build Command: `npm install; npm run build`
4. Publish Directory: `dist`
5. Add env: `VITE_API_URL` = backend Render URL

---

## Troubleshooting

| Issue | Solution |
|-------|---------|
| CORS error | Make sure backend has `app.use(cors())` |
| MongoDB connection fails | Check Atlas whitelist (0.0.0.0/0) and credentials |
| Frontend can't reach API | Verify `VITE_API_URL` env variable is correct |
| Render spins down (free tier) | First request after inactivity takes ~30s |
