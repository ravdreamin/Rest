# Deploying BookVault

This guide will help you deploy your MERN application for free using:
- **MongoDB Atlas** (Database)
- **Render** (Backend)
- **Vercel** (Frontend)

---

## 1. MongoDB Atlas (Database)

1. Go to [mongodb.com](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Create a new **Cluster** (select a free tier provider/region).
3. **Database Access**: Create a database user (e.g., `admin` and a password). Save the password!
4. **Network Access**: Add IP Address -> `0.0.0.0/0` (Allow access from anywhere).
5. **Get Connection String**:
   - Click **Connect** > **Drivers**.
   - Copy the string. It looks like:
     `mongodb+srv://admin:<password>@cluster0.abcde.mongodb.net/?retryWrites=true&w=majority`
   - Replace `<password>` with your actual password.

---

## 2. Deploy Backend (Render)

1. Push your code to a GitHub repository.
2. Go to [render.com](https://render.com) and create a free account.
3. Click **New +** -> **Web Service**.
4. Connect your GitHub repository.
5. Setup the service:
   - **Name**: `bookvault-server`
   - **Root Directory**: `server` (Important!)
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
6. **Environment Variables** (Advanced):
   - Add `MONGODB_URI`: Paste your MongoDB connection string from Step 1.
   - Add `PORT`: `5000` (Render might auto-assign one, but good to have).
   - Add `NODE_ENV`: `production`.
7. Click **Create Web Service**.
8. Wait for it to deploy. Once done, copy the URL (e.g., `https://bookvault-server.onrender.com`).

---

## 3. Deploy Frontend (Vercel)

1. Go to [vercel.com](https://vercel.com) and create a free account.
2. Click **Add New** -> **Project**.
3. Import your GitHub repository.
4. Setup the project:
   - **Framework Preset**: Vite (should auto-detect).
   - **Root Directory**: Click "Edit" and clearer select `client`.
5. **Environment Variables**:
   - Add `VITE_API_URL`: Paste your Render Backend URL **without the trailing slash** (e.g., `https://bookvault-server.onrender.com`).
     *(Note: If you paste it with a slash, e.g. `...com/`, the API calls might fail like `...com//api/books`)*.
6. Click **Deploy**.

---

## Done! 🚀

Your frontend URL (e.g., `https://bookvault.vercel.app`) is now live and talking to your backend on Render!
