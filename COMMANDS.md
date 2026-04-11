# 🎯 Quick Commands Reference

## 🚀 Development

### Start Development Server
```bash
npm run dev
```
- Opens at http://localhost:5173 (or next available port)
- Hot Module Replacement (HMR) enabled
- Changes reflect instantly

### Build for Production
```bash
npm run build
```
- Creates optimized production build
- Output: `dist/` folder
- Minified & compressed

### Preview Production Build
```bash
npm run preview
```
- Preview the production build locally
- Test before deploying

### Lint Code
```bash
npm run lint
```
- Check code quality
- Find potential issues

## 📦 Package Management

### Install Dependencies
```bash
npm install
```
- Install all dependencies from package.json
- Run this first after cloning

### Update Dependencies
```bash
npm update
```
- Update all packages to latest compatible versions

### Check for Vulnerabilities
```bash
npm audit
```
- Scan for security issues

### Fix Vulnerabilities
```bash
npm audit fix
```
- Automatically fix security issues

## 🚀 Netlify Deployment

### Install Netlify CLI
```bash
npm install -g netlify-cli
```
- Install globally (one-time)

### Login to Netlify
```bash
netlify login
```
- Opens browser for authentication

### Initialize Site
```bash
netlify init
```
- Create new site or link existing
- Configure build settings

### Deploy to Production
```bash
netlify deploy --prod
```
- Deploy to production URL
- Site goes live

### Deploy Preview
```bash
netlify deploy
```
- Deploy to preview URL
- Test before going live

### Open Site Dashboard
```bash
netlify open
```
- Opens Netlify dashboard in browser

### View Site
```bash
netlify open:site
```
- Opens deployed site in browser

## 🔧 Troubleshooting

### Clear Node Modules & Reinstall
```bash
# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules
npm install

# Or use this shortcut
rmdir /s /q node_modules & npm install
```

### Clear Build Cache
```bash
# Windows
Remove-Item -Recurse -Force dist
npm run build
```

### Clear All & Fresh Install
```bash
# Windows (PowerShell)
Remove-Item -Recurse -Force node_modules, dist
npm install
npm run build
```

### Fix Package Lock Issues
```bash
Remove-Item package-lock.json
npm install
```

## 📊 Testing & Quality

### Check Build Size
```bash
npm run build
# Look at the output for file sizes
```

### Test Production Build Locally
```bash
npm run build
npm run preview
```

### Check for Unused Dependencies
```bash
npm ls
```

## 🎨 Customization Workflow

### 1. Start Dev Server
```bash
npm run dev
```

### 2. Make Changes
- Edit files in `src/`
- Changes auto-reload

### 3. Test Build
```bash
npm run build
npm run preview
```

### 4. Deploy
```bash
netlify deploy --prod
```

## 🔄 Git Workflow (If Using Git)

### Initialize Git
```bash
git init
git add .
git commit -m "Initial commit"
```

### Connect to GitHub
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Regular Updates
```bash
git add .
git commit -m "Update hero section"
git push
```

## 📱 Mobile Testing

### Test on Local Network
```bash
npm run dev -- --host
```
- Access from phone on same network
- Shows network URL in terminal

## 🎯 Quick Deploy Workflow

### First Time Deploy
```bash
# 1. Build
npm run build

# 2. Deploy
netlify deploy --prod
```

### Update & Redeploy
```bash
# 1. Make changes
# 2. Test locally
npm run dev

# 3. Build
npm run build

# 4. Deploy
netlify deploy --prod
```

## 🆘 Common Issues

### Port Already in Use
```bash
# Vite will automatically use next available port
# Or kill the process using the port
```

### Build Fails
```bash
# Clear everything and rebuild
Remove-Item -Recurse -Force node_modules, dist
npm install
npm run build
```

### Netlify Deploy Fails
```bash
# Check build locally first
npm run build

# If local build works, check Netlify logs
netlify logs
```

### Form Not Working
```bash
# Redeploy after first submission
netlify deploy --prod
```

## 📚 Documentation Commands

### View README
```bash
type README.md
```

### View Quick Start
```bash
type QUICKSTART.md
```

### View Deployment Guide
```bash
type DEPLOYMENT.md
```

### View Checklist
```bash
type CHECKLIST.md
```

## 🎉 One-Line Deploy

### Complete Deploy Process
```bash
npm run build && netlify deploy --prod
```

### Test & Deploy
```bash
npm run lint && npm run build && netlify deploy --prod
```

---

## 💡 Pro Tips

1. **Always test build before deploy**
   ```bash
   npm run build && npm run preview
   ```

2. **Use preview deploys for testing**
   ```bash
   netlify deploy  # Preview first
   netlify deploy --prod  # Then production
   ```

3. **Keep dependencies updated**
   ```bash
   npm update
   npm audit fix
   ```

4. **Monitor build size**
   - Check after each build
   - Keep assets optimized

---

**Need more help?** Check the other documentation files!
