# Deployment Guide for Your Portfolio

## Option 1: Vercel (Recommended - Easiest)

### Steps:

1. **Create a GitHub Account** (if you don't have one)
   - Go to https://github.com
   - Sign up for free

2. **Push Your Code to GitHub**
   ```bash
   # Initialize git (if not already done)
   git init
   
   # Add all files
   git add .
   
   # Commit
   git commit -m "Initial portfolio commit"
   
   # Create a new repository on GitHub, then:
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

3. **Deploy to Vercel**
   - Go to https://vercel.com
   - Sign up with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your site will be live in ~2 minutes!

4. **Your Portfolio URL**
   - Vercel gives you a free URL like: `your-portfolio.vercel.app`
   - You can also add a custom domain later

---

## Option 2: Netlify

### Steps:

1. **Push to GitHub** (same as above)

2. **Deploy to Netlify**
   - Go to https://netlify.com
   - Sign up with GitHub
   - Click "Add new site" → "Import an existing project"
   - Select your repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Your Portfolio URL**
   - Netlify gives you: `your-portfolio.netlify.app`

---

## Option 3: GitHub Pages

### Steps:

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update vite.config.ts**
   Add base path:
   ```ts
   export default defineConfig({
     base: '/YOUR_REPO_NAME/',
     plugins: [react()],
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to your repo → Settings → Pages
   - Source: gh-pages branch
   - Your site: `https://YOUR_USERNAME.github.io/YOUR_REPO_NAME`

---

## Quick Deploy Commands

### For Vercel (via CLI):
```bash
npm install -g vercel
vercel
```

### For Netlify (via CLI):
```bash
npm install -g netlify-cli
netlify deploy
netlify deploy --prod
```

---

## Important Notes:

1. **Environment Variables**: If you add any later, set them in your hosting platform's dashboard

2. **Custom Domain**: All platforms allow you to add your own domain (e.g., sangharsa.com)

3. **Auto-Deploy**: Both Vercel and Netlify auto-deploy when you push to GitHub

4. **Free Tier**: All options above have generous free tiers perfect for portfolios

---

## Recommended: Vercel
- ✅ Easiest setup
- ✅ Best for React/Vite
- ✅ Fastest deployment
- ✅ Free SSL certificate
- ✅ Automatic deployments

