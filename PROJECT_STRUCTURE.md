# 📁 Project Structure

```
portfolio/
├── public/
│   ├── _redirects              # Netlify redirect rules
│   └── cv.pdf                  # Your CV file (add this)
│
├── src/
│   ├── components/
│   │   ├── Hero.jsx           # Hero section with slicing animations
│   │   ├── About.jsx          # About, experience, education (Bento layout)
│   │   ├── TechStack.jsx      # Tech stack with marquee animation
│   │   ├── Projects.jsx       # Featured projects with parallax
│   │   ├── Contact.jsx        # Contact form + social links
│   │   └── Footer.jsx         # Minimal footer
│   │
│   ├── App.jsx                # Main app component
│   ├── main.jsx               # React entry point
│   └── index.css              # Global styles + Tailwind config
│
├── index.html                 # HTML entry + Netlify form detection
├── package.json               # Dependencies
├── vite.config.js             # Vite configuration
├── tailwind.config.js         # Tailwind CSS configuration
├── postcss.config.js          # PostCSS configuration
├── netlify.toml               # Netlify deployment config
├── README.md                  # Project documentation
├── DEPLOYMENT.md              # Deployment guide
└── .gitignore                 # Git ignore rules
```

## 🎨 Component Breakdown

### Hero.jsx
- **Slicing text reveal animations** using Framer Motion
- **3D floating profile card** with continuous animation
- **Magnetic hover effects** on CTA buttons
- Smooth scroll to projects section

### About.jsx
- **Bento box layout** for experience timeline
- **Staggered entrance animations**
- Current roles with "Current" badges
- Education card with gradient background
- Certification display

### TechStack.jsx
- **Infinite marquee** animation for tech logos
- **Floating grid** with spring animations
- Hover effects with rotation
- Gradient overlays for smooth edges

### Projects.jsx
- **Horizontal scroll** with parallax effect
- **Staggered card animations**
- **3D hover effects** (rotateY, scale)
- Gradient headers per project
- Tech stack tags with delayed animations
- External link and GitHub buttons

### Contact.jsx
- **Netlify Forms integration**
- Animated social media cards
- Magnetic hover effects
- Form validation
- Honeypot spam protection

### Footer.jsx
- Minimal design
- Animated heart icon
- Copyright information

## 🎭 Animation Patterns

### Slicing Animation
```jsx
const textVariants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i) => ({
    y: 0,
    opacity: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      ease: [0.6, 0.05, 0.01, 0.9],
    },
  }),
};
```

### Staggered Children
```jsx
const containerVariants = {
  visible: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};
```

### Magnetic Hover
```jsx
whileHover={{ 
  scale: 1.05, 
  boxShadow: "0 20px 40px rgba(37, 99, 235, 0.3)" 
}}
```

### Parallax Scroll
```jsx
const y = useTransform(
  scrollYProgress,
  [0, 1],
  [100, -100]
);
```

## 🎨 Design System

### Colors
- **Primary**: `#2563EB` (Blue 600)
- **Primary Dark**: `#1D4ED8` (Blue 700)
- **Accent Light**: `#EFF6FF` (Blue 50)
- **Accent**: `#DBEAFE` (Blue 100)
- **Text**: `#0F172A` (Slate 900)

### Typography
- **Font Family**: Plus Jakarta Sans, Inter
- **Headings**: 
  - H1: 56-72px (text-6xl/7xl)
  - H2: 48px (text-5xl)
  - H3: 24px (text-2xl)
- **Body**: 18-20px (text-lg/xl)

### Spacing
- **Section Padding**: py-20 (5rem)
- **Container Max Width**: max-w-7xl
- **Grid Gaps**: gap-6 to gap-12

### Border Radius
- **Cards**: rounded-3xl (1.5rem)
- **Buttons**: rounded-2xl (1rem)
- **Small Elements**: rounded-xl (0.75rem)

### Shadows
- **Cards**: shadow-lg, shadow-xl
- **Hover**: shadow-2xl
- **Custom**: `0 20px 40px rgba(37, 99, 235, 0.3)`

## 🔧 Configuration Files

### tailwind.config.js
- Custom color palette
- Extended border radius
- Font family configuration

### vite.config.js
- React plugin
- Build optimizations

### netlify.toml
- Build command: `npm run build`
- Publish directory: `dist`
- SPA redirect rules

### postcss.config.js
- Tailwind CSS v4 PostCSS plugin

## 📦 Dependencies

### Production
- `react` - UI library
- `react-dom` - React DOM renderer
- `framer-motion` - Animation library
- `lucide-react` - Icon library

### Development
- `vite` - Build tool
- `tailwindcss` - CSS framework
- `@tailwindcss/postcss` - Tailwind v4 PostCSS
- `@vitejs/plugin-react` - Vite React plugin
- `eslint` - Code linting

## 🚀 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 📝 Customization Guide

### Update Personal Info
1. Edit content in each component file
2. Update meta tags in `index.html`
3. Add your CV to `public/cv.pdf`

### Change Colors
1. Update `src/index.css` theme variables
2. Modify gradient classes in components

### Add New Section
1. Create component in `src/components/`
2. Import and add to `App.jsx`
3. Update navigation if needed

### Modify Animations
1. Find animation variants in component
2. Adjust timing, easing, or effects
3. Test in browser

---

Built with ❤️ using React + Vite + Tailwind + Framer Motion
