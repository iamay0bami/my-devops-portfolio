# Deployment Guide

## Quick Deployment to Vercel

### Method 1: Vercel Dashboard (Recommended for First Time)

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy via Vercel**
   - Go to https://vercel.com/signup
   - Sign up/Login with GitHub
   - Click "New Project"
   - Import your repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"
   - Done! Your site will be live at `https://your-project.vercel.app`

### Method 2: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```
   
   Follow the prompts:
   - Set up and deploy? **Y**
   - Which scope? Choose your account
   - Link to existing project? **N** (first time)
   - Project name? Press enter for default
   - In which directory? **./`
   - Want to override settings? **N**

4. **Production Deployment**
   ```bash
   vercel --prod
   ```

## Custom Domain Setup

After deployment:

1. Go to Vercel Dashboard → Your Project → Settings → Domains
2. Add your custom domain
3. Configure DNS settings:
   - **A Record**: Point to `76.76.21.21`
   - **CNAME**: Point `www` to `cname.vercel-dns.com`
4. Wait for DNS propagation (can take up to 48 hours)

## Environment Variables (if needed)

In Vercel Dashboard:
1. Go to Settings → Environment Variables
2. Add any required variables
3. Redeploy for changes to take effect

## Performance Optimization

Your site is automatically optimized by Vercel:
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Image optimization
- ✅ Edge caching
- ✅ Gzip compression

## Monitoring

Check your deployment:
- **Analytics**: Vercel Dashboard → Analytics
- **Logs**: Vercel Dashboard → Deployments → View Logs
- **Performance**: Use Lighthouse in Chrome DevTools

## Troubleshooting

### Build Fails
- Check build logs in Vercel dashboard
- Ensure all dependencies are in `package.json`
- Test build locally: `npm run build`

### Domain Issues
- Verify DNS settings in your domain registrar
- Check domain configuration in Vercel
- Wait for DNS propagation

### Updates Not Showing
- Clear browser cache
- Check deployment status in Vercel
- Ensure latest commit was deployed

## Continuous Deployment

Every push to `main` branch automatically triggers:
1. Build
2. Deploy to production
3. Update live site

For preview deployments, push to other branches.
