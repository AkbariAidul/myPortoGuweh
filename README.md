# Aidul Akbari - Portfolio Website

Modern, animated personal portfolio website built with React, Tailwind CSS, and Framer Motion.

## 🚀 Tech Stack

- **React 19** - UI Library
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - Icons

## 🎨 Features

- ✨ Premium "slicing" animations with Framer Motion
- 🎯 BuildWithAngga (BWA) design style
- 📱 Fully responsive design
- 🎭 Interactive 3D-like elements
- 🎪 Smooth parallax scrolling
- 📬 Netlify Forms integration
- ⚡ Optimized performance

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📦 Deployment to Netlify

### Option 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Option 2: Git Integration

1. Push your code to GitHub
2. Go to [Netlify](https://app.netlify.com)
3. Click "Add new site" → "Import an existing project"
4. Connect your GitHub repository
5. Netlify will auto-detect the build settings from `netlify.toml`
6. Click "Deploy site"

### Option 3: Drag & Drop

1. Run `npm run build`
2. Go to [Netlify Drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to deploy

## 📝 Configuration

The portfolio is configured with:

- **Build Command**: `npm run build`
- **Publish Directory**: `dist`
- **Node Version**: 18

All settings are in `netlify.toml`.

## 🎯 Sections

1. **Hero** - Animated introduction with CTA buttons
2. **About** - Experience timeline and education
3. **Tech Stack** - Infinite marquee of technologies
4. **Projects** - Featured projects with staggered animations
5. **Contact** - Contact form with Netlify Forms
6. **Footer** - Minimal footer with social links

## 🎨 Design System

- **Primary Blue**: #2563EB to #1D4ED8
- **Accent Light Blue**: #EFF6FF, #DBEAFE
- **Text**: #0F172A (Deep Slate)
- **Font**: Plus Jakarta Sans, Inter
- **Border Radius**: rounded-2xl, rounded-3xl

## 📧 Contact Form

The contact form uses Netlify Forms. After deployment:

1. Go to your Netlify dashboard
2. Navigate to Forms section
3. You'll receive email notifications for new submissions

## 📄 License

© 2026 Aidul Akbari. All rights reserved.

---

Built with ❤️ by Aidul Akbari
