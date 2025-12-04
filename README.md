# Connor Fraas - Portfolio Site

A high-end AI resume / case study portfolio site built with Next.js, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **React 18**

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Project Structure

- `app/` - Next.js App Router pages and layouts
- `components/` - Reusable React components
  - `Navbar.tsx` - Sticky navigation with smooth scroll
  - `HeroSection.tsx` - Hero section with CTA buttons
  - `WhatIDoSection.tsx` - Three service cards
  - `ProjectsSection.tsx` - Three signature project cards
  - `SystemsSection.tsx` - AI systems architecture overview
  - `ThinkingSection.tsx` - AI philosophy and framework
  - `AboutSection.tsx` - Personal story and values
  - `ContactSection.tsx` - Contact form and CTA

## TODOs

The following items need to be completed:

1. **Resume PDF**: Update resume download links to point to actual resume PDF file (`/resume.pdf`)
   - Location: `components/Navbar.tsx`, `components/HeroSection.tsx`, `components/ContactSection.tsx`

2. **Email Address**: Update email placeholder in contact section
   - Location: `components/ContactSection.tsx` (line ~107)

3. **Contact Form Backend**: Wire up contact form submission to backend service
   - Location: `components/ContactSection.tsx` (handleSubmit function)
   - Current: Shows alert placeholder
   - Recommended: Integrate with email service (e.g., Resend, SendGrid) or API route

4. **Text Refinement**: Review and refine any copy as needed

5. **Optional Enhancements**:
   - Add scroll animations with IntersectionObserver
   - Add loading states
   - Add analytics
   - SEO optimization with metadata

## Design

- Dark theme with navy/black background
- Electric blue/cyan accent colors
- Glassmorphism effects with backdrop blur
- Smooth scroll navigation
- Responsive design (mobile-first)

## License

Private project - All rights reserved.

