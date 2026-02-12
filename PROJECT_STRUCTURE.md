# Project Structure

```
devops-portfolio/
├── app/                          # Next.js App Router
│   ├── blog/                     # Blog routes
│   │   ├── [slug]/              # Dynamic blog post pages
│   │   │   └── page.tsx         # Individual post template
│   │   └── page.tsx             # Blog listing page
│   ├── globals.css              # Global styles & Tailwind
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Home page
│   └── sitemap.ts               # SEO sitemap generation
│
├── components/                   # React components
│   ├── blog/                    # Blog-specific components
│   │   └── BlogList.tsx         # Blog posts listing
│   ├── About.tsx                # About section
│   ├── Contact.tsx              # Contact section
│   ├── Experience.tsx           # Experience timeline
│   ├── Footer.tsx               # Site footer
│   ├── Hero.tsx                 # Landing hero section
│   ├── Navigation.tsx           # Top navigation bar
│   ├── Projects.tsx             # Projects with diagrams
│   ├── Resume.tsx               # Resume download section
│   ├── Skills.tsx               # Skills grid
│   └── ThemeProvider.tsx        # Dark mode provider
│
├── public/                       # Static assets
│   ├── Ayobami_Agboola_Resume.pdf  # Resume file
│   ├── og-image.svg             # Social media preview
│   └── robots.txt               # SEO robots file
│
├── .eslintrc.json               # ESLint configuration
├── .gitignore                   # Git ignore rules
├── CUSTOMIZATION.md             # Customization guide
├── DEPLOYMENT.md                # Deployment instructions
├── README.md                    # Main documentation
├── next.config.js               # Next.js configuration
├── package.json                 # Dependencies & scripts
├── postcss.config.js            # PostCSS configuration
├── setup.sh                     # Setup automation script
├── tailwind.config.js           # Tailwind CSS config
└── tsconfig.json                # TypeScript configuration
```

## Key Files Explained

### Core Application

- **`app/layout.tsx`**: Root layout with SEO metadata, fonts, and theme provider
- **`app/page.tsx`**: Home page composing all sections
- **`app/globals.css`**: Global styles, Tailwind directives, custom utilities

### Components

All components use:
- Framer Motion for animations
- Tailwind CSS for styling
- TypeScript for type safety
- Responsive design patterns

### Configuration Files

- **`tailwind.config.js`**: Custom colors, fonts, animations
- **`next.config.js`**: Next.js build configuration
- **`tsconfig.json`**: TypeScript compiler options

### Documentation

- **`README.md`**: Setup, features, deployment overview
- **`DEPLOYMENT.md`**: Detailed deployment guide
- **`CUSTOMIZATION.md`**: How to personalize the site

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes
- **Icons**: Lucide React
- **Fonts**: Inter (sans), JetBrains Mono (mono)

## Development Workflow

1. **Local Development**: `npm run dev`
2. **Build**: `npm run build`
3. **Production Preview**: `npm start`
4. **Deploy**: Push to GitHub → Auto-deploy via Vercel

## File Naming Conventions

- **Components**: PascalCase (e.g., `Hero.tsx`)
- **Utilities**: camelCase
- **Config files**: kebab-case (e.g., `next.config.js`)
- **Documentation**: UPPERCASE.md

## Best Practices

- Each component is self-contained
- Animations use `useInView` for performance
- Dark mode via CSS variables
- Mobile-first responsive design
- Semantic HTML for accessibility
