# Vercel Deployment Guide for Ghostland

## ⚠️ Current Issue
There's a Git author email mismatch preventing CLI deployment. Here are your options:

## 🚀 Option 1: Deploy via Vercel Dashboard (Recommended)

### Step 1: Push to GitHub (Already Done ✅)
Your code is already on GitHub at: `https://github.com/sterl27/Ghostland`

### Step 2: Deploy via Vercel Dashboard
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click on your **"ghostland"** project
3. Go to the **"Deployments"** tab
4. Click **"Redeploy"** on the latest deployment
   - OR -
5. Vercel will auto-deploy when you push to `main` branch

### Step 3: Set Environment Variables
Before deploying, make sure these are set in Vercel Dashboard:

1. Go to **Project Settings** → **Environment Variables**
2. Add the following variables:

```
VITE_SUPABASE_URL=https://xexzplnyzblflucfvbwt.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhleHpwbG55emJsZmx1Y2Z2Ynd0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU2MDYzOTksImV4cCI6MjA4MTE4MjM5OX0.drf9NB6j1S7JwEUA98KSDy3EM7Ayhn5BZ_stm2BdNh4
```

3. Make sure to select **"Production"** environment
4. Click **"Save"**

---

## 🔧 Option 2: Fix Git Author Email

The error occurs because your Git email (`sterl@example.com`) doesn't match your Vercel team access.

### Fix the Git Config:
```bash
# Set your GitHub email globally
git config --global user.email "your-actual-email@example.com"

# Or set it just for this repo
cd ~/Ghostland
git config user.email "your-actual-email@example.com"

# Then try deploying again
npx vercel --prod
```

---

## 🌐 Option 3: GitHub Integration (Automatic)

### Enable Auto-Deploy:
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Select your **ghostland** project
3. Go to **Settings** → **Git**
4. Make sure GitHub integration is connected
5. Enable **"Production Branch"** → `main`

Now every push to `main` will auto-deploy! ✨

---

## 📋 Pre-Deployment Checklist

### ✅ Code Ready
- [x] Latest code pushed to GitHub
- [x] Supabase Auth configured
- [x] Environment variables documented

### ⚙️ Vercel Configuration
- [ ] Environment variables set in Vercel Dashboard
- [ ] Build command: `npm run build` (default)
- [ ] Output directory: `dist` (default for Vite)
- [ ] Node version: 18.x or higher

### 🔐 Supabase Configuration
After deployment, update Supabase settings:

1. Go to [Supabase Dashboard](https://supabase.com/dashboard/project/xexzplnyzblflucfvbwt)
2. Navigate to **Authentication** → **URL Configuration**
3. Add your Vercel URL to:
   - **Site URL**: `https://your-app.vercel.app`
   - **Redirect URLs**: 
     - `https://your-app.vercel.app`
     - `https://your-app.vercel.app/**`

---

## 🎯 Quick Deploy via Dashboard

1. **Visit**: https://vercel.com/sterl27s-projects/ghostland
2. **Click**: "Redeploy" on the latest deployment
3. **Wait**: ~2 minutes for build to complete
4. **Test**: Visit your production URL

---

## 🐛 Troubleshooting

### Build Fails
- Check build logs in Vercel Dashboard
- Verify all dependencies are in `package.json`
- Ensure environment variables are set

### Auth Not Working
- Verify Supabase environment variables are set
- Check Supabase redirect URLs include your Vercel domain
- Clear browser cache and try again

### 404 Errors
- Ensure `dist` folder is being generated
- Check Vercel build output directory setting

---

## 📊 Your Project Info

- **Project ID**: `prj_KiPDm8QEi7MhKPcpYAlAYMF2qFzT`
- **Team**: `sterl27's projects`
- **GitHub Repo**: `sterl27/Ghostland`
- **Supabase Project**: `xexzplnyzblflucfvbwt`

---

## 🎉 After Deployment

Once deployed, your app will be available at:
- **Production**: `https://ghostland.vercel.app` (or your custom domain)
- **Preview**: Auto-generated for each PR

### Test Your Deployment:
1. Visit your production URL
2. Click "Sign In"
3. Create an account
4. Search for a song
5. Add to favorites

---

## 💡 Pro Tips

1. **Auto-Deploy**: Push to `main` = instant deployment
2. **Preview Deployments**: Every PR gets its own URL
3. **Environment Variables**: Use different values for preview vs production
4. **Analytics**: Enable Vercel Analytics in project settings
5. **Custom Domain**: Add your own domain in project settings

---

Need help? Check the [Vercel Documentation](https://vercel.com/docs) or [Supabase Docs](https://supabase.com/docs).
