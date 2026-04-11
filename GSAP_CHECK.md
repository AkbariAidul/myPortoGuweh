# GSAP Animation Checklist

## ✅ GSAP Implementation Status

### Installed Packages
- ✅ GSAP 3.14.2 installed
- ✅ ScrollTrigger plugin registered

### Components with GSAP Animations

#### 1. **Navbar** ✅
- Slide down animation from top
- Logo scale animation
- Menu items stagger animation
- **File**: `src/components/Navbar.jsx`

#### 2. **Hero** ✅
- Split text character animation
- Subtitle slide up
- Description fade in
- CTA buttons stagger
- Social icons scale/bounce
- Parallax scroll effect
- **File**: `src/components/Hero.jsx`

#### 3. **About** ✅
- Title slide up
- Cards stagger animation (y: 80)
- ScrollTrigger on section entry
- **File**: `src/components/About.jsx`

#### 4. **TechStack** ✅
- Title animation
- Tech items scale/bounce (back.out easing)
- ScrollTrigger activation
- **File**: `src/components/TechStack.jsx`

#### 5. **Projects** ✅
- Title animation
- Project cards slide up individually
- ScrollTrigger per card
- **File**: `src/components/Projects.jsx`

#### 6. **Contact** ✅
- Title animation
- Form slide from left
- Contact info cards stagger
- **File**: `src/components/Contact.jsx`

#### 7. **Footer** ✅
- Children stagger animation
- ScrollTrigger on footer entry
- **File**: `src/components/Footer.jsx`

## 🔍 How to Verify GSAP is Working

### Method 1: Visual Check
1. Open http://localhost:5174/ in browser
2. **Navbar should**:
   - Slide down from top when page loads
   - Logo should scale in
   - Menu items should appear one by one

3. **Hero section should**:
   - Text characters appear one by one (split text effect)
   - Buttons slide up with stagger
   - Social icons bounce in

4. **Scroll down** and watch:
   - About cards slide up when entering viewport
   - Tech stack items bounce in
   - Project cards slide up individually
   - Contact form animates from left

### Method 2: Browser Console Check
Open browser console (F12) and type:
```javascript
// Check if GSAP is loaded
console.log(window.gsap);

// Check ScrollTrigger
console.log(window.ScrollTrigger);

// Get all active GSAP animations
console.log(gsap.globalTimeline.getChildren());
```

### Method 3: Check Network Tab
1. Open DevTools (F12)
2. Go to Network tab
3. Refresh page
4. Search for "gsap" - you should see GSAP loaded from node_modules

## 🐛 Troubleshooting

### Issue: Navbar not visible
**Solution**: 
- Navbar has `z-50` and backdrop blur
- Check if ThemeToggle is overlapping (it has z-50 too)
- Navbar should have semi-transparent background

### Issue: Animations not playing
**Possible causes**:
1. **GSAP not loaded**: Check console for errors
2. **Refs not attached**: Make sure all refs are properly attached to DOM elements
3. **StrictMode double render**: React 19 StrictMode may cause animations to run twice in dev mode (this is normal)

**Solutions**:
```javascript
// Add this to check if refs are working
useEffect(() => {
  console.log('Ref attached:', heroRef.current);
}, []);
```

### Issue: Animations run twice
**Cause**: React StrictMode in development
**Solution**: This is normal in dev mode. In production build, animations will run once.

### Issue: ScrollTrigger not working
**Check**:
1. ScrollTrigger is registered: `gsap.registerPlugin(ScrollTrigger);`
2. Trigger element exists in DOM
3. Start/end positions are correct

## 🎨 Current Color Palette

Primary color (Bright Blue): `#0EA5E9` (cyan-500 in Tailwind)

Used in:
- Navbar logo gradient
- Hero badge, buttons, social hover
- About section icons and badges
- Tech stack hover effects
- Project highlights
- Contact form focus states
- Footer links

## 🚀 Quick Test

Run this in browser console to test GSAP:
```javascript
gsap.to('.test', { x: 100, duration: 1 });
```

If GSAP is working, any element with class "test" will move 100px to the right.

## 📝 Notes

- All animations use `gsap.context()` for proper cleanup
- ScrollTrigger animations activate at "top 80%" or "top 75%"
- Easing functions: power3.out, power4.out, back.out(1.7)
- Stagger delays: 0.05 - 0.15 seconds
- Animation durations: 0.5 - 1 second

## ✨ Animation Timing

- Navbar: 0.8s (immediate on load)
- Hero split text: 0.8s with 0.03s stagger
- Hero subtitle: 0.8s (delay 0.6s)
- Hero description: 0.8s (delay 0.8s)
- Hero CTA: 0.6s (delay 1s)
- Hero social: 0.5s (delay 1.2s)
- Section animations: 0.6-1s on scroll trigger
