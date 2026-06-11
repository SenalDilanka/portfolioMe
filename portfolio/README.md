# Personal Portfolio — IT Undergraduate

A modern, luxury dark-theme personal portfolio website for an IT undergraduate.

## 🗂 Folder Structure

```
portfolio/
├── index.html              ← Main HTML file (all 11 sections)
├── css/
│   └── style.css           ← Full custom CSS (dark/light theme, animations, glass)
├── js/
│   └── script.js           ← Interactions, typing effect, counters, AOS
├── assets/
│   ├── images/
│   │   └── profile.jpg     ← Add your profile photo here
│   └── documents/
│       └── cv.pdf          ← Add your CV/Resume here
└── README.md
```

## ✅ Quick Setup Checklist

### 1. Replace placeholder text
Search for `[Your Name]`, `[Your Email]`, `[Your GitHub URL]`, `[Your LinkedIn URL]`,
`[Your University Name]`, `[Your School Name]`, `[Company Name]` and replace them.

### 2. Add your profile photo
- Place your photo at: `assets/images/profile.jpg`
- In `index.html`, uncomment the `<img>` tag and remove the `.photo-placeholder` div:
  ```html
  <img src="assets/images/profile.jpg" alt="Your Name - IT Undergraduate">
  ```

### 3. Add your CV
- Place your CV at: `assets/documents/cv.pdf`

### 4. Update loader initials
- In `index.html`, change the `YN` in `<div class="loader-logo">YN</div>` and nav logo to your initials.

### 5. Update project links
- Replace `href="#"` on project GitHub and Demo buttons with real URLs.

### 6. Customize stats
- Update the `data-target` values on `.stat-num` elements for accurate counts.

### 7. Personalize content
- About section bio
- Skills percentages
- Education details
- Experience descriptions
- Certifications earned

## 🎨 Design Features

- **Luxury dark theme** with gold (#c8a96e) and teal (#4ecdc4) accents
- **Light mode toggle** — persists via localStorage
- **Glassmorphism cards** with blur, border, and glow effects
- **Typing effect** cycling through 6 role titles
- **Animated counters** trigger on scroll
- **Skill progress bars** animate on scroll into view
- **AOS (custom)** fade-up/left/right/zoom on scroll
- **Parallax orbs** follow mouse cursor
- **Mobile-first** hamburger nav with full-screen overlay
- **Loading animation** on page entry
- **Scroll-to-top** button appears after 300px scroll
- **Active nav highlighting** as you scroll through sections

## 📱 Sections

1. Hero — Photo, name, typing effect, CTA buttons
2. About — Bio, info grid, animated stats
3. Skills — Progress bars + tool chips
4. Education — Timeline design
5. Projects — 6 project cards with hover overlay
6. Experience — 4 experience cards
7. Certifications — 6 cert cards with badges
8. Services — 8 service cards
9. Testimonials — 3 review cards
10. Contact — Form + info + Google Maps
11. Footer — Links + copyright

## 🌐 Deployment

Works as a **static website** — deploy to:
- GitHub Pages (free)
- Netlify (free, drag & drop)
- Vercel (free)
- InfinityFree / 000webhost (free PHP hosting)

## 🛠 Technologies Used

- HTML5 (semantic, accessible, SEO meta tags)
- CSS3 (variables, grid, flexbox, keyframes, backdrop-filter)
- Vanilla JavaScript (no dependencies)
- Bootstrap 5 Grid (CDN)
- Font Awesome 6 (CDN)
- Google Fonts: Cormorant Garamond + DM Sans + JetBrains Mono
