# Deployment Guide - Cycle Partner Guide

## Quick Deploy to Vercel (Recommended)

Vercel is the easiest way to deploy this Next.js app:

1. **Install Vercel CLI** (if you haven't already):
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   cd cycle-partner-guide
   vercel
   ```

3. Follow the prompts:
   - Set up and deploy? → Yes
   - Which scope? → Your account
   - Link to existing project? → No
   - Project name? → cycle-partner-guide (or custom name)
   - Directory? → ./ (leave default)
   - Override settings? → No

4. Your app will be live at the provided URL!

## Alternative: Vercel via GitHub

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Click "Deploy"

## Alternative: Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build** your app:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

4. Point to the `.next` directory when prompted

## Alternative: Static Hosting

Since this is a client-side app, you can also host it on any static hosting service:

1. Build the app:
   ```bash
   npm run build
   npm run export
   ```

2. Upload the `out` directory to:
   - GitHub Pages
   - Cloudflare Pages
   - AWS S3 + CloudFront
   - Any static hosting service

## Custom Domain

After deployment, you can add a custom domain through your hosting provider's dashboard.

## Environment Variables

This app doesn't require any environment variables - everything runs client-side!

## PWA Installation

Once deployed, users can:
- **iOS**: Safari → Share → Add to Home Screen
- **Android**: Chrome → Menu → Install App
- **Desktop**: Look for install icon in address bar

## Post-Deployment

After deploying, test:
- [ ] Period logging works
- [ ] Calendar displays correctly
- [ ] Settings persist
- [ ] PWA installs correctly
- [ ] Works offline (after first visit)

## Monitoring

No analytics or tracking are included by default to respect user privacy. If you want to add analytics, consider privacy-first options like:
- Plausible
- Fathom
- Simple Analytics

## Updates

To deploy updates:
```bash
git push  # If using Git integration
# OR
vercel    # If using CLI
```

## Support

For issues, check:
- Next.js docs: https://nextjs.org/docs
- Vercel docs: https://vercel.com/docs
- Project README.md
