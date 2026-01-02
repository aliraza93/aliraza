# Ali Raza - Portfolio Website

A modern, SEO-optimized portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## 🚀 Tech Stack

- **Next.js 16** (App Router) - React framework with server components
- **TypeScript** - Type-safe development
- **Tailwind CSS v4** - Utility-first CSS framework
- **shadcn/ui** - High-quality, accessible component library
- **Geist Font** - Modern, readable typography

## ✨ Features

### SEO & Performance
- ✅ Server-side rendering (SSR)
- ✅ Automatic sitemap generation
- ✅ robots.txt configuration
- ✅ Open Graph & Twitter Card metadata
- ✅ Image optimization
- ✅ Font optimization with `next/font`

### UI Components
- ✅ Button component with variants
- ✅ Card component system
- ✅ Responsive design
- ✅ Dark mode support (via CSS variables)
- ✅ Accessible focus states

### Developer Experience
- ✅ TypeScript strict mode
- ✅ ESLint configuration
- ✅ Utility functions (`cn()` for class merging)
- ✅ SEO utilities for metadata generation
- ✅ Constants file for site-wide config

## 📁 Project Structure

```
/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with SEO
│   ├── page.tsx           # Home page
│   ├── sitemap.ts         # Dynamic sitemap
│   ├── robots.ts          # Robots.txt
│   └── globals.css        # Global styles & theme
├── components/
│   └── ui/                # shadcn/ui components
│       ├── button.tsx
│       └── card.tsx
├── lib/
│   ├── utils.ts           # Utility functions
│   ├── seo.ts             # SEO metadata helpers
│   └── constants.ts       # Site constants
└── public/                # Static assets
```

## 🛠️ Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🎨 Customization

### Update Site Config

Edit `lib/seo.ts` to update:
- Site name and title
- Description
- URL
- Social media links

### Update Theme Colors

Edit `app/globals.css` to customize:
- Color variables
- Dark mode colors
- Border radius

### Add Components

Use shadcn/ui CLI to add more components:

```bash
npx shadcn@latest add [component-name]
```

## 📝 Next Steps

1. **Add Content**
   - Create case studies
   - Add testimonials
   - Write service descriptions

2. **Add Pages**
   - `/services` - Services page
   - `/case-studies` - Case studies listing
   - `/about` - About page
   - `/contact` - Contact form

3. **Enhance SEO**
   - Add OG images
   - Set up analytics
   - Configure structured data

4. **Add Features**
   - Contact form with Server Actions
   - MDX for blog/case studies
   - Email integration (Resend)

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Vercel Deployment](https://vercel.com/docs)

## 📄 License

Private project - All rights reserved.
