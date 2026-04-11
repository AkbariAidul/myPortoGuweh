# ⚡ Quick Start Guide

## 🎯 What You Have

A fully functional, animated portfolio website with:
- ✅ React + Vite setup
- ✅ Tailwind CSS v4 configured
- ✅ Framer Motion animations
- ✅ 6 sections (Hero, About, Tech Stack, Projects, Contact, Footer)
- ✅ Netlify deployment ready
- ✅ Contact form with Netlify Forms
- ✅ Responsive design
- ✅ BWA (BuildWithAngga) style

## 🚀 Get Started in 3 Steps

### 1. Install & Run

```bash
cd portfolio
npm install
npm run dev
```

Open http://localhost:5173 (or 5174 if 5173 is busy)

### 2. Customize Your Content

Replace placeholder content with your actual information:

**Hero Section** (`src/components/Hero.jsx`)
- Update name, role, tagline
- Replace profile card with your photo

**About Section** (`src/components/About.jsx`)
- Update experience timeline
- Modify education details
- Update certifications

**Projects Section** (`src/components/Projects.jsx`)
- Update project descriptions
- Add project links
- Modify tech stacks

**Contact Section** (`src/components/Contact.jsx`)
- Verify email, LinkedIn, GitHub links

**Add Your CV**
- Replace `public/cv.pdf` with your actual CV

### 3. Deploy to Netlify

**Option A: Netlify CLI (Fastest)**
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify deploy --prod
```

**Option B: GitHub + Netlify**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```
Then connect repository on Netlify dashboard.

**Option C: Drag & Drop**
```bash
npm run build
```
Drag `dist` folder to https://app.netlify.com/drop

## 📝 Important Files to Customize

1. **index.html** - Update meta tags, title, description
2. **public/cv.pdf** - Add your actual CV
3. **src/components/*.jsx** - Update all personal information
4. **README.md** - Update with your project details

## 🎨 Customization Tips

### Change Colors
Edit `src/index.css`:
```css
@theme {
  --color-primary: #2563eb;        /* Your primary color */
  --color-primary-dark: #1d4ed8;   /* Darker shade */
  --color-accent: #dbeafe;         /* Accent color */
}
```

### Add Profile Image
1. Add image to `src/assets/profile.jpg`
2. Update Hero.jsx:
```jsx
import profileImg from '../assets/profile.jpg';
// Replace the "AA" placeholder with:
<img src={profileImg} alt="Profile" className="w-48 h-48 rounded-full" />
```

### Modify Animations
Each component has animation variants at the top. Adjust:
- `duration` - Animation speed
- `delay` - Start delay
- `ease` - Easing function
- `staggerChildren` - Delay between child animations

## 🔧 Development Commands

```bash
npm run dev      # Start dev server (http://localhost:5173)
npm run build    # Build for production (creates dist/)
npm run preview  # Preview production build
npm run lint     # Check code quality
```

## 📦 Project Structure

```
src/
├── components/
│   ├── Hero.jsx       # Landing section
│   ├── About.jsx      # Experience & education
│   ├── TechStack.jsx  # Technologies
│   ├── Projects.jsx   # Portfolio projects
│   ├── Contact.jsx    # Contact form
│   └── Footer.jsx     # Footer
├── App.jsx            # Main component
├── main.jsx           # Entry point
└── index.css          # Global styles
```

## 🐛 Troubleshooting

**Port already in use?**
- Vite will automatically try another port (5174, 5175, etc.)

**Build fails?**
```bash
rm -rf node_modules dist
npm install
npm run build
```

**Animations not working?**
- Check browser console for errors
- Ensure Framer Motion is installed: `npm list framer-motion`

**Contact form not working after deploy?**
- Check Netlify dashboard → Forms
- Verify `data-netlify="true"` in Contact.jsx
- May need to submit once to activate

## 📚 Learn More

- [React Docs](https://react.dev)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Framer Motion](https://www.framer.com/motion/)
- [Netlify Docs](https://docs.netlify.com)

## 🎉 You're Ready!

Your portfolio is production-ready. Just customize the content and deploy!

**Next Steps:**
1. ✅ Run `npm run dev` to see it live
2. ✅ Update all personal information
3. ✅ Add your CV and profile image
4. ✅ Test the build: `npm run build`
5. ✅ Deploy to Netlify

---

Need help? Check `PROJECT_STRUCTURE.md` for detailed documentation or `DEPLOYMENT.md` for deployment guide.
