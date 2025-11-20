# ⚡ Quick Reference - Developer Cheat Sheet

## 🚀 Commands

```bash
# Development
npm run dev

# Production Build
npm run build

# Preview Build
npm run preview

# Install Dependencies
npm install

# Add Package
npm install <package-name>
```

## 📁 File Locations

```
Main Component: src/components/HowItWorksSection.jsx
Card Component: src/components/FeatureCard.jsx
Icons: src/components/icons.jsx
Hook: src/hooks/useIntersectionObserver.js
Exports: src/components/index.js
Config: tailwind.config.js
Global CSS: src/index.css
```

### 1. Install Dependencies (if needed)

```bash
npm install tailwindcss postcss autoprefixer
```

```bash
# Reinstall v3
npm install -D tailwindcss@3 postcss autoprefixer
```

### PropTypes error?

```bash
npm install prop-types
```

### Animation not firing?

```jsx
// Check threshold
useIntersectionObserver({ threshold: 0.1 });
```

### Icons not showing?

```jsx
// Ensure proper import
import { PhoneIcon, ClockIcon, ShieldIcon } from "./icons";
```

---

### Verify Tailwind Classes

```bash
# Check if classes are generated
npm run build
# Check dist/assets/*.css
```

---

## 💾 Backup Critical Files

```bash
# Before major changes
cp src/components/HowItWorksSection.jsx src/components/HowItWorksSection.backup.jsx
```

---

## 🎨 Tailwind Utility Reference

```jsx
// Commonly used in components
className="
  bg-gray-50          // Background
  py-16 px-4          // Padding
  md:px-8             // Responsive padding
  max-w-6xl mx-auto   // Centering
  grid md:grid-cols-3 // Grid layout
  gap-8               // Grid gap
  text-center         // Alignment
  font-bold           // Weight
  text-3xl            // Size
  text-gray-900       // Color


```
