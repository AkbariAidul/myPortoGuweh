# 🚀 Deployment Guide - Netlify

## Quick Deploy (Recommended)

### Method 1: Netlify CLI (Fastest)

```bash
# 1. Install Netlify CLI globally
npm install -g netlify-cli

# 2. Login to your Netlify account
netlify login

# 3. Initialize and deploy
netlify init

# Follow the prompts:
# - Create & configure a new site
# - Build command: npm run build
# - Publish directory: dist

# 4. Deploy to production
netlify deploy --prod
```

### Method 2: Git Integration (Auto-Deploy)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Connect to Netlify**
   - Go to [https://app.netlify.com](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Choose "GitHub" and select your repository
   - Netlify will auto-detect settings from `netlify.toml`:net
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"

3. **Auto-Deploy Setup**
   - Every push to `main` branch will trigger automatic deployment
   - Pull requests will get deploy previews

### Method 3: Drag & Drop

```bash
# 1. Build the project
npm run build

# 2. Go to Netlify Drop
# Visit: https://app.netlify.com/drop

# 3. Drag the 'dist' folder
# Drop it on the page to deploy instantly
```

## 📋 Pre-Deployment Checklist

- [ ] Test build locally: `npm run build`
- [ ] Test production preview: `npm run preview`
- [ ] Update meta tags in `index.html` (title, description, OG tags)
- [ ] Add your CV file to `public/cv.pdf`
- [ ] Replace profile image placeholder with actual image
- [ ] Test contact form after deployment
- [ ] Update social media links if needed

## 🔧 Post-Deployment Configuration

### 1. Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Click "Add custom domain"
3. Follow DNS configuration instructions
4. Enable HTTPS (automatic with Netlify)

### 2. Contact Form Setup

The contact form uses Netlify Forms (already configured):

1. After first deployment, go to your site dashboard
2. Navigate to "Forms" tab
3. You'll see the "contact" form listed
4. Configure email notifications:
   - Go to Form settings
   - Add notification email
   - Customize notification template

### 3. Environment Variables (If Needed)

If you add any API keys later:

1. Go to Site settings → Environment variables
2. Add your variables
3. Redeploy the site

## 🎯 Build Configuration

The project is configured via `netlify.toml`:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 🔍 Troubleshooting

### Build Fails

```bash
# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Form Not Working

1. Check that the hidden form in `index.html` exists
2. Verify `data-netlify="true"` attribute in Contact.jsx
3. Check Netlify dashboard → Forms section
4. May need to redeploy after first form submission

### 404 on Refresh

- Ensure `_redirects` file exists in `public/` folder
- Or check `netlify.toml` has redirect rules

## 📊 Performance Optimization

After deployment, check:

1. **Lighthouse Score**
   - Open DevTools → Lighthouse
   - Run audit on deployed site
   - Target: 90+ on all metrics

2. **Netlify Analytics** (Optional paid feature)
   - Real user monitoring
   - Core Web Vitals tracking

## 🔄 Continuous Deployment

With Git integration, your workflow becomes:

```bash
# Make changes
git add .
git commit -m "Update hero section"
git push

# Netlify automatically:
# 1. Detects the push
# 2. Runs npm run build
# 3. Deploys to production
# 4. Sends notification
```

## 🎉 Your Site is Live!

After deployment, you'll get:
- **Live URL**: `https://your-site-name.netlify.app`
- **Deploy previews** for pull requests
- **Automatic HTTPS**
- **CDN distribution** worldwide
- **Form handling** built-in

---

Need help? Check [Netlify Docs](https://docs.netlify.com) or [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html#netlify)
