# 🚀 Quick Start Guide

Get your DevOps portfolio up and running in 5 minutes!

## Prerequisites

- Node.js 18+ installed ([Download](https://nodejs.org/))
- Git installed
- Code editor (VS Code recommended)

## Step 1: Setup Project

```bash
# Navigate to the project directory
cd devops-portfolio

# Install dependencies
npm install

# Or use the setup script
chmod +x setup.sh
./setup.sh
```

## Step 2: Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your portfolio!

## Step 3: Customize Your Portfolio

### Essential Updates

1. **Personal Info** - `components/Hero.tsx`
   - Update your name
   - Update your title/tagline

2. **About Section** - `components/About.tsx`
   - Update your bio
   - Update current position

3. **Contact Info** - `components/Contact.tsx`
   - Update email, GitHub, LinkedIn

4. **Resume** - `public/`
   - Replace `Ayobami_Agboola_Resume.pdf` with your resume

### Quick Customization Checklist

```bash
# Files to update:
✓ components/Hero.tsx          # Your name & title
✓ components/About.tsx         # Your bio
✓ components/Skills.tsx        # Your skills
✓ components/Projects.tsx      # Your projects
✓ components/Experience.tsx    # Your work history
✓ components/Contact.tsx       # Your contact info
✓ public/Ayobami_Agboola_Resume.pdf  # Your resume
✓ app/layout.tsx              # SEO metadata
```

## Step 4: Test Your Build

```bash
# Build for production
npm run build

# Test production build
npm start
```

Visit [http://localhost:3000](http://localhost:3000) to verify everything works!

## Step 5: Deploy to Vercel

### Option A: GitHub + Vercel Dashboard (Easiest)

1. **Create GitHub Repository**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin YOUR_GITHUB_REPO_URL
   git push -u origin main
   ```

2. **Deploy on Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Click "Deploy"
   - Done! 🎉

### Option B: Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

## 🎨 Color Scheme

Current theme: **Industrial DevOps**
- Primary: Teal (#14b8a6)
- Base: White/Slate
- Accent: Steel gray

To change colors, edit `tailwind.config.js`

## 📱 Features Included

✅ Light/Dark mode toggle
✅ Responsive design
✅ SEO optimized
✅ Blog functionality
✅ Project showcase with diagrams
✅ Resume download
✅ Contact section
✅ Smooth animations

## 🔧 Common Commands

```bash
# Development
npm run dev          # Start dev server

# Production
npm run build        # Build for production
npm start            # Run production build

# Linting
npm run lint         # Run ESLint
```

## 📚 Next Steps

1. **Customize Content**: See `CUSTOMIZATION.md`
2. **Add Blog Posts**: Edit `components/blog/BlogList.tsx`
3. **Update Projects**: Edit `components/Projects.tsx`
4. **Add Custom Domain**: See `DEPLOYMENT.md`
5. **Advanced Features**: Check Next.js docs

## 🆘 Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Port Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Theme Not Working
- Clear browser cache
- Check browser console for errors
- Ensure `next-themes` is installed

## 📖 Documentation

- **README.md**: Full documentation
- **DEPLOYMENT.md**: Deployment guide
- **CUSTOMIZATION.md**: Customization guide
- **PROJECT_STRUCTURE.md**: File organization

## 🎯 Checklist

Before deploying:
- [ ] Updated all personal information
- [ ] Replaced resume PDF
- [ ] Tested dark mode
- [ ] Checked mobile view
- [ ] Verified all links work
- [ ] Ran `npm run build` successfully
- [ ] Updated metadata in `app/layout.tsx`

## 💡 Pro Tips

1. Use the setup script: `./setup.sh`
2. Test locally before deploying
3. Keep animations subtle and performant
4. Update sitemap when adding pages
5. Test on multiple devices

## 🚀 You're Ready!

Your portfolio is now:
- ✅ Built with modern tech
- ✅ Optimized for performance
- ✅ SEO-friendly
- ✅ Ready to deploy

Happy deploying! 🎉
