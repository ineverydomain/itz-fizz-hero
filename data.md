# Antigravity Hero Section - Implementation Guide

## Project Overview

A React-based hero section with GSAP ScrollTrigger animations that creates a smooth, scroll-driven "antigravity" effect where elements move based on scroll progress.

---

## Step 1: Project Setup

### 1.1 Create React App

```bash
npx create-react-app itz-fizz-hero
cd itz-fizz-hero
```

### 1.2 Install Dependencies

```bash
npm install gsap tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 1.3 Configure Tailwind CSS

Update the files as shown in the configuration section below.

---

## Step 2: Project Structure

Create this folder structure:

```
src/
├── components/
│   ├── Hero.jsx
│   ├── Stats.jsx
│   └── ScrollObject.jsx
├── App.js
├── App.css
└── index.css
```

---

## Step 3: Configuration Files

### File: `tailwind.config.js`

See CODE_TAILWIND_CONFIG.js

### File: `src/index.css`

See CODE_INDEX_CSS.css

---

## Step 4: Component Implementation

### File: `src/components/Stats.jsx`

This component displays the metrics with staggered animations.

### File: `src/components/ScrollObject.jsx`

This component contains the central animated object that moves with scroll.

### File: `src/components/Hero.jsx`

The main hero section that orchestrates all animations.

### File: `src/App.js`

The root application component.

### File: `src/App.css`

Additional custom styles.

---

## Step 5: Asset Preparation

### 5.1 Add Your Object Image

Place your main object image (e.g., car, product) in `public/images/`:

```
public/
└── images/
    └── main-object.png
```

Update the `src` in `ScrollObject.jsx` to match your image filename.

### 5.2 Optional: Background Assets

Add any background images or textures to the `public/images/` folder.

---

## Step 6: Running the Project

### Development Mode

```bash
npm start
```

Visit `http://localhost:3000`

### Production Build

```bash
npm run build
```

---

## Step 7: Deploying to GitHub Pages

### 7.1 Install gh-pages

```bash
npm install --save-dev gh-pages
```

### 7.2 Update package.json

Add these lines to your `package.json`:

```json
{
  "homepage": "https://YOUR_USERNAME.github.io/itz-fizz-hero",
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

### 7.3 Deploy

```bash
npm run deploy
```

---

## Step 8: Customization Guide

### Animation Timing

In `Hero.jsx`, adjust these values:

- `stagger: 0.2` - Controls delay between letter animations
- `duration: 1.5` - Controls animation speed
- `scrub: 1` - Controls scroll smoothness (lower = more responsive)

### Scroll Path

In `ScrollObject.jsx`, modify the `to` values:

- `x: "100vw"` - Horizontal movement distance
- `y: "-50vh"` - Vertical movement distance
- `scale: 1.5` - Size change
- `rotation: 360` - Rotation amount

### Colors & Styling

Update Tailwind classes in components or modify `tailwind.config.js` theme.

### Responsive Breakpoints

Default breakpoints:

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

---

## Step 9: Performance Optimization

### 9.1 Use Transform Properties

All animations use `transform` (✓ already implemented) instead of `top/left` for 60fps performance.

### 9.2 Lazy Load Images

For production, consider lazy loading:

```jsx
<img loading="lazy" src="..." alt="..." />
```

### 9.3 Code Splitting

For larger apps, implement code splitting:

```jsx
const Hero = lazy(() => import("./components/Hero"));
```

---

## Step 10: Testing Checklist

- [ ] Desktop scroll animation is smooth
- [ ] Mobile/tablet layouts display correctly
- [ ] Stats animate in proper sequence
- [ ] Hero headline letters stagger correctly
- [ ] Object follows scroll progress accurately
- [ ] No layout shift or reflow during animations
- [ ] Works in Chrome, Firefox, Safari, Edge
- [ ] Performance is 60fps (check DevTools Performance tab)

---

## Troubleshooting

### Animation Not Working

1. Check browser console for errors
2. Ensure GSAP is imported correctly
3. Verify ScrollTrigger plugin is registered

### Scroll Not Triggering

1. Add more content after hero section
2. Check `start` and `end` trigger points
3. Add `markers: true` to ScrollTrigger for debugging

### Layout Issues

1. Verify Tailwind is loading (check element styles in DevTools)
2. Check `index.css` imports Tailwind directives
3. Clear cache and rebuild

---

## Advanced Enhancements

### Add Parallax Layers

```jsx
gsap.to(".background-layer", {
  scrollTrigger: {
    trigger: heroRef.current,
    scrub: 2, // Slower than foreground
  },
  y: "30vh",
});
```

### Add Mouse Movement Effect

```jsx
useEffect(() => {
  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;
    gsap.to(".floating-object", { x, y, duration: 1 });
  };
  window.addEventListener("mousemove", handleMouseMove);
  return () => window.removeEventListener("mousemove", handleMouseMove);
}, []);
```

### Add Loading Animation

Create a loading state that triggers before the main animations.

---

## Resources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [React Docs](https://react.dev/)

---

## Next Steps

1. Complete all file implementations from the code files
2. Test on multiple devices and browsers
3. Optimize images for web (WebP format recommended)
4. Add analytics tracking if needed
5. Deploy to GitHub Pages
6. Share and gather feedback!

---

**Happy Coding! 🚀**
