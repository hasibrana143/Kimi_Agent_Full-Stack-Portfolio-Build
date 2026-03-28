# Full Stack Portfolio Website Prompt

Create a modern, dark-themed portfolio website for a full-stack developer using React, TypeScript, Tailwind CSS, and Vite. This should be a single-page application with smooth scroll animations and a distinctive coral accent color scheme.

## Tech Stack
- React 19 with TypeScript
- Vite as build tool
- Tailwind CSS with custom configuration
- Radix UI components (for accessible primitives)
- Lucide React for icons
- Custom animations with CSS keyframes

## Color Palette
- **Background**: #0d0d0d (dark), #181818 (dark-light), #2b2b2b (dark-lighter)
- **Primary/Accent**: #ff5a65 (coral), #ffa7ac (coral-light)
- **Text**: #ffffff (white), #ccc (gray), #ccc/70 (muted)
- **Card**: #181818

## Project Structure
```
src/
├── components/ui/     # Reusable UI components (Button, Card, etc.)
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── sections/         # Page sections
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── About.tsx
│   ├── Projects.tsx
│   ├── Experience.tsx
│   ├── Contact.tsx
│   └── Footer.tsx
├── App.tsx           # Main app component
├── main.tsx          # Entry point
└── index.css         # Global styles
```

## Sections Required

### 1. Navigation (Navigation.tsx)
- Fixed header with blur backdrop
- Logo/Name on left
- Navigation links: Home, About, Projects, Experience, Contact
- Smooth scroll to sections on click
- Mobile-responsive with hamburger menu

### 2. Hero Section (Hero.tsx)
- Full viewport height (min-h-screen)
- Name: "Alex Chen"
- Title: "Full Stack Developer"
- Tagline: "Building digital experiences that matter"
- Description paragraph about expertise
- Two CTA buttons: "View My Work" (primary coral), "Get In Touch" (outline)
- Social links: GitHub, LinkedIn, Twitter, Email
- Avatar image with coral border glow effect
- Floating tech badges (React, Node, TypeScript, Python)
- "Available for work" badge
- Scroll down indicator with bounce animation
- Background gradient and glow effects

### 3. About Section (About.tsx)
- Section title
- About content with profile image
- Skills/expertise highlights
- Animated on scroll

### 4. Projects Section (Projects.tsx)
- Section title with "View All Projects" link
- 6 project cards in a 3-column grid (responsive: 2 on tablet, 1 on mobile)
- Each card contains:
  - Project image (16:9 aspect ratio)
  - Project title
  - Description
  - Tech stack tags (pills with coral styling)
  - GitHub and Live Demo icons on hover
- Projects to include:
  1. E-Commerce Platform (React, Node.js, MongoDB, Stripe)
  2. Task Management App (Next.js, TypeScript, PostgreSQL, Socket.io)
  3. AI Content Generator (Python, OpenAI, FastAPI, React)
  4. Social Media Analytics (Vue.js, Django, Redis, Chart.js)
  5. Video Streaming Service (React, AWS, FFmpeg, GraphQL)
  6. Real Estate Marketplace (Next.js, Prisma, Google Maps, Tailwind)

### 5. Experience Section (Experience.tsx)
- Work experience timeline
- Company name, role, duration
- Description of responsibilities

### 6. Contact Section (Contact.tsx)
- Contact form with fields: Name, Email, Message
- Submit button with coral styling
- Alternative contact info (email, social links)

### 7. Footer (Footer.tsx)
- Copyright text
- Social links
- Back to top button

## Styling Requirements

### Tailwind Configuration (tailwind.config.js)
- Custom colors: coral, dark, dark-light, dark-lighter
- Custom shadows: glow, glow-lg
- Custom animations: fade-in, slide-in-bottom, slide-in-left, slide-in-right, float, pulse-glow
- Extended border radius values

### Global CSS (index.css)
- Inter font from Google Fonts
- Custom CSS variables for colors
- Smooth scroll behavior
- Custom scrollbar (dark with coral thumb)
- Focus styles with coral ring
- Reduced motion support
- Selection color with coral tint

## Animations
- Page load animations with staggered delays
- Scroll-triggered animations using Intersection Observer
- Hover effects on cards and buttons (scale, glow)
- Floating animations for tech badges
- Pulse glow effect on avatar
- Smooth scroll between sections

## Responsive Breakpoints
- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: > 1024px (3 columns for projects)

## UI Components Required
- Button (variants: default, outline, ghost)
- Card (with hover effects)
- Input (with focus styles)
- Badge (for tech tags)
- Avatar (for profile)
- Accordion (for FAQs if needed)
- Tabs (for projects filtering if needed)

## Images Required
- hero-avatar.png (profile picture)
- project-ecommerce.png
- project-taskapp.png
- project-ai.png
- project-analytics.png
- project-streaming.png
- project-realestate.png
- about-illustration.png

## How to Use This Prompt

1. Initialize a new Vite + React + TypeScript project
2. Install dependencies:
   
```
bash
   npm install tailwindcss postcss autoprefixer
   npx tailwindcss init -p
   npm install lucide-react
   npm install @radix-ui/react-slot @radix-ui/react-button @radix-ui/react-avatar @radix-ui/react-tabs @radix-ui/react-accordion
   
```
3. Copy the project structure and files
4. Add the Tailwind configuration
5. Add global styles
6. Create all section components
7. Run `npm run dev` to start the development server

## Key Implementation Notes
- Use `useState` and `useEffect` for loading animations
- Create a custom `useScrollAnimation` hook using Intersection Observer
- Use CSS custom properties for theming
- Implement smooth scrolling with `scrollIntoView({ behavior: 'smooth' })`
- Use semantic HTML (section, article, nav, footer)
- Ensure accessibility (aria-labels, focus states)
