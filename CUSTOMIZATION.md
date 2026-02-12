# Customization Guide

This guide will help you personalize the portfolio to match your information and preferences.

## 🎨 Quick Customization Checklist

### 1. Personal Information

#### `app/layout.tsx`
Update the metadata and SEO information:
```typescript
export const metadata: Metadata = {
  title: 'Your Name | DevOps Engineer',
  description: 'Your custom description...',
  metadataBase: new URL('https://your-domain.com'),
  // Update all metadata fields with your information
}
```

#### `components/Hero.tsx`
Update your name and tagline:
```typescript
<h1>Your Name</h1>
<h2>Your Title</h2>
<p>Your custom tagline...</p>
```

#### `components/About.tsx`
Update your bio, current position, and education

#### `components/Contact.tsx`
Update all contact information:
- Email
- GitHub username
- LinkedIn profile
- Location

### 2. Professional Experience

#### `components/Experience.tsx`
Update the `experiences` array with your work history

#### `components/Skills.tsx`
Update the `skillCategories` array with your technical skills

### 3. Projects

#### `components/Projects.tsx`
Update the `projects` array with your projects. Each project should include:
- Title
- Description
- Tech stack
- GitHub link
- Time period

**Note**: The architecture diagrams are custom-built. Update them to match your actual project architecture or create new SVG diagrams.

### 4. Blog Configuration

#### `components/blog/BlogList.tsx`
Add your blog posts to the `blogPosts` array

#### `app/blog/[slug]/page.tsx`
Add full blog post content in the `blogPosts` object

**For production blogs**, consider:
- Using MDX files in a `content/` directory
- Integrating a CMS (Contentful, Sanity)
- Using markdown with gray-matter

### 5. Resume

Replace the resume file:
```bash
# Replace this file with your resume
public/Ayobami_Agboola_Resume.pdf
```

Update the reference in `components/Resume.tsx` if you change the filename.

### 6. Styling & Branding

#### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  teal: {
    500: '#your-primary-color',
    600: '#your-darker-shade',
  },
}
```

#### Logo
Update the logo in `components/Navigation.tsx` and `components/Footer.tsx`:
```typescript
<span className="text-teal-600">{'<'}</span>
YourInitials
<span className="text-teal-600">{'/>'}</span>
```

#### Fonts
Change fonts in `app/layout.tsx`:
```typescript
import { YourFont, YourMonoFont } from 'next/font/google'
```

### 7. SEO & Metadata

#### Sitemap
Update `app/sitemap.ts` with your domain and pages

#### Robots.txt
Update `public/robots.txt` with your domain

#### OG Image
Replace `public/og-image.svg` with your custom social media image (1200x630px)

## 🎯 Advanced Customization

### Animation Timing
Edit animation delays and durations in component files:
```typescript
transition={{ delay: 0.2, duration: 0.6 }}
```

### Section Order
Rearrange sections in `app/page.tsx`:
```typescript
<Hero />
<About />
<Skills />
// ... reorder as needed
```

### Add New Sections
1. Create component in `components/`
2. Import in `app/page.tsx`
3. Add navigation link in `components/Navigation.tsx`

### Dark Mode Colors
Update dark mode colors in `app/globals.css`:
```css
.dark {
  --background: 15 23 42;
  --foreground: 248 250 252;
}
```

## 📱 Responsive Breakpoints

Tailwind breakpoints used:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

Adjust responsive classes as needed:
```typescript
className="text-base sm:text-lg md:text-xl lg:text-2xl"
```

## 🔧 Component Structure

```
components/
├── Navigation.tsx      - Top navigation bar
├── Hero.tsx           - Landing section
├── About.tsx          - About section
├── Skills.tsx         - Skills grid
├── Projects.tsx       - Projects with diagrams
├── Experience.tsx     - Work timeline
├── Resume.tsx         - Resume download
├── Contact.tsx        - Contact information
├── Footer.tsx         - Site footer
└── blog/
    ├── BlogList.tsx   - Blog post list
    └── ...
```

## 💡 Tips

1. **Test locally** before deploying: `npm run dev`
2. **Build test**: `npm run build` to catch errors
3. **Optimize images**: Use Next.js Image component
4. **Keep animations subtle**: Don't overwhelm users
5. **Test dark mode**: Ensure all colors work in both themes
6. **Mobile first**: Design for mobile, enhance for desktop

## 🆘 Need Help?

- Check Next.js documentation: https://nextjs.org/docs
- Tailwind CSS docs: https://tailwindcss.com/docs
- Framer Motion docs: https://www.framer.com/motion/

## 📝 Checklist Before Deploy

- [ ] Updated all personal information
- [ ] Replaced resume PDF
- [ ] Updated project links and descriptions
- [ ] Tested all navigation links
- [ ] Verified all external links work
- [ ] Tested dark mode thoroughly
- [ ] Checked mobile responsiveness
- [ ] Updated metadata and SEO
- [ ] Tested build process: `npm run build`
- [ ] Verified all images load
- [ ] Updated domain in sitemap and robots.txt
