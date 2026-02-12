# Ayobami Agboola - DevOps Portfolio

A modern, production-ready portfolio website built with Next.js, showcasing DevOps engineering expertise with an industrial, blueprint-inspired design aesthetic.

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes (Light/Dark mode)
- **Icons**: Lucide React
- **Language**: TypeScript

## ✨ Features

- 🎨 Industrial DevOps-inspired design with blueprint patterns
- 🌓 Light/Dark mode toggle
- 📱 Fully responsive across all devices
- ⚡ Optimized performance with Next.js 14
- 🎬 Smooth scroll-based animations
- 📊 Interactive architecture diagrams for projects
- 📝 Built-in blog functionality
- 🔍 Full SEO optimization
- ♿ Accessibility-focused

## 📋 Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd devops-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Add your resume**
   - Place your resume PDF in the `/public` directory
   - Name it `Ayobami_Agboola_Resume.pdf` (or update the path in `components/Resume.tsx`)

4. **Run development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🚀 Deployment to Vercel

### Option 1: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow prompts** to link your project

### Option 2: GitHub Integration

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure settings
6. Click "Deploy"

### Custom Domain

After deployment, you can add a custom domain:

1. Go to your project in Vercel dashboard
2. Navigate to Settings → Domains
3. Add your custom domain
4. Follow DNS configuration instructions

**Note**: You can start with Vercel's subdomain (e.g., `yourproject.vercel.app`) and add a custom domain later without any code changes.

## 📝 Customization

### Update Personal Information

Edit the following files with your information:

- `app/layout.tsx` - Update metadata and SEO information
- `components/Hero.tsx` - Update name and title
- `components/About.tsx` - Update bio and current position
- `components/Skills.tsx` - Update skills and technologies
- `components/Projects.tsx` - Update projects list
- `components/Experience.tsx` - Update work experience
- `components/Contact.tsx` - Update contact information

### Blog Posts

Blog posts are currently stored in:
- `components/blog/BlogList.tsx` - List of blog posts
- `app/blog/[slug]/page.tsx` - Individual blog post content

**For production**, consider:
- Using MDX for blog posts
- Integrating a headless CMS (Contentful, Sanity, Strapi)
- Using markdown files with gray-matter

### Color Customization

Update colors in `tailwind.config.js`:

```javascript
colors: {
  teal: {
    500: '#14b8a6', // Your primary accent color
    600: '#0d9488',
  },
}
```

## 📊 Performance Optimization

- Images are optimized automatically by Next.js Image component
- Fonts are optimized with `next/font`
- Automatic code splitting
- Static site generation for blog posts
- Lazy loading for animations

## 🔧 Environment Variables

Create a `.env.local` file if you need to add:

```env
# Add any environment variables here
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Contact

**Ayobami Agboola**
- Email: ayobamiagboola2004@gmail.com
- GitHub: [@iamay0bami](https://github.com/iamay0bami)
- LinkedIn: [ayobamiagboola](https://linkedin.com/in/ayobamiagboola)

## 🎯 Future Enhancements

- [ ] Add MDX support for blog posts
- [ ] Integrate with a CMS
- [ ] Add project case studies
- [ ] Implement contact form with email service
- [ ] Add testimonials section
- [ ] Implement advanced filtering for projects
- [ ] Add RSS feed for blog
- [ ] Implement view counter for blog posts

---

Built with ❤️ using Next.js, Tailwind CSS, and Framer Motion
