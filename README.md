# Asyxa - Elite Development Agency Website

A world-class, Awwwards-worthy agency website built with Next.js 14, showcasing technical excellence and cutting-edge design.

## Features

- **Interactive Hero Section** - Fluid gradient background with mouse-tracking animations
- **Bento Grid Layout** - Modern card-based architecture with micro-interactions
- **Immersive Contact Form** - Multi-step "Project Blueprint" interface with real-time validation
- **Portfolio Showcase** - Parallax scroll effects highlighting key projects
- **60fps Animations** - Powered by Framer Motion and GSAP
- **Dark Mode Design** - Elite color scheme with Electric Indigo accents
- **Fully Responsive** - Optimized for all devices and screen sizes

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion + GSAP
- **UI Components**: Radix UI (customized)
- **Forms**: React Hook Form + Zod
- **Email**: Resend API
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

1. Clone the repository:
```bash
cd "Asyxa Page"
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=re_your_api_key_here
```

Get your Resend API key from: https://resend.com/api-keys

### Development

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
├── app/
│   ├── page.tsx              # Homepage
│   ├── portfolio/            # Portfolio page
│   ├── contact/              # Contact page
│   ├── api/send-email/       # Email API route
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── ui/                   # Reusable UI components
│   │   ├── magnetic-button.tsx
│   │   ├── bento-grid.tsx
│   │   ├── project-card.tsx
│   │   ├── interactive-background.tsx
│   │   └── project-blueprint-form.tsx
│   ├── sections/             # Page sections
│   │   ├── hero.tsx
│   │   └── why-asyxa.tsx
│   ├── navigation.tsx        # Site navigation
│   └── footer.tsx            # Site footer
├── lib/
│   └── utils.ts              # Utility functions
└── tailwind.config.js        # Tailwind configuration
```

## Key Pages

### Home ([/](http://localhost:3000))
- Hero section with interactive gradient background
- "Why Asyxa" Bento Grid showcasing core competencies
- Animated statistics

### Portfolio ([/portfolio](http://localhost:3000/portfolio))
- 4 featured projects: Shipcomarine, Naas Trading, Sierra, Immune.ae
- Parallax scroll effects
- High-resolution project mockups

### Contact ([/contact](http://localhost:3000/contact))
- Multi-step Project Blueprint form
- Real-time validation with Zod
- Email submission via Resend to khasim.a@asyxa.com

## Design System

### Colors
- **Background**: Pitch Black (#050505)
- **Surface**: Deep Ash (#111111)
- **Primary**: Electric Indigo (HSL: 263, 100%, 65%)
- **Accent**: Used sparingly for CTAs and highlights

### Typography
- **Display Font**: Space Grotesk (headings)
- **Body Font**: Inter (body text)

### Animations
- Entrance animations: fade-in, fade-in-up
- Hover effects: scale, glow borders
- Magnetic button interactions
- Parallax scroll effects

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | Resend API key for email functionality | Yes |

## Performance Optimizations

- React Server Components for faster initial load
- Optimized images with Next.js Image component
- Code splitting and lazy loading
- CSS animations using GPU acceleration
- Minimal bundle size with tree-shaking

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

Private - All rights reserved by Asyxa

## Contact

For inquiries: [khasim.a@asyxa.com](mailto:khasim.a@asyxa.com)

---

Built with precision by Asyxa. 🚀
