# 🚀 Deployment Guide -3. Import `realityedit.io` repositoryRealityEdit.io

## Quick Deploy to Vercel (Recommended)

### 1. Install Git and Node.js
- **Git**: https://git-scm.com/download/win
- **Node.js**: https://nodejs.org/ (LTS version)

### 2. Create GitHub Repository
```bash
# After installing Git, run these commands:
git init
git add .
git commit -m "Initial commit - RealityEdit.io"
git branch -M main
git remote add origin https://github.com/Petrkostal63/realityedit.io.git
git push -u origin main
```

### 3. Deploy to Vercel
1. Go to **https://vercel.com**
2. Sign up with GitHub
3. Click **"New Project"**
4. Import `editreality.io` repository
5. Set environment variables:
   - `OPENAI_API_KEY` - your OpenAI API key
   - `STRIPE_PUBLIC_KEY` - your Stripe public key
   - `STRIPE_SECRET_KEY` - your Stripe secret key
   - `CLOUDINARY_CLOUD_NAME` - your Cloudinary name
   - `CLOUDINARY_API_KEY` - your Cloudinary key
   - `CLOUDINARY_API_SECRET` - your Cloudinary secret
6. Click **"Deploy"**

### 4. Custom Domain Setup
1. In Vercel dashboard, go to your project
2. Click **"Domains"**
3. Add `realityedit.io`
4. Follow DNS setup instructions

## Alternative: Deploy to Netlify

1. Go to **https://netlify.com**
2. Drag & drop your project folder
3. Set environment variables in site settings
4. Connect custom domain

## Cost Estimation

### Free Tier (Testing)
- **Vercel**: Free hosting
- **Cloudinary**: 25GB storage free
- **OpenAI**: Pay per use (~$0.01-0.03 per image)

### Production (Monthly)
- **Vercel Pro**: $20/month
- **Cloudinary**: $89/month (100GB)
- **Stripe**: 2.9% + 30¢ per transaction
- **Total**: ~$120/month + transaction fees

## API Keys Setup

### OpenAI API Key
1. Go to https://openai.com/api/
2. Create account and get API key
3. Add to environment variables

### Stripe Keys
1. Go to https://stripe.com
2. Create account
3. Get publishable and secret keys
4. Set up webhooks for payments

### Cloudinary Keys
1. Go to https://cloudinary.com
2. Create free account
3. Get cloud name, API key, and secret

## Domain Setup for editreality.io

### Buy Domain
- **Namecheap**: ~$12/year
- **GoDaddy**: ~$15/year
- **Google Domains**: ~$12/year

### DNS Configuration
Point these DNS records to Vercel:
```
A Record: @ → 76.76.19.61
CNAME Record: www → realityedit.io
```

---

**After deployment, your site will be live at: https://realityedit.io** 🎉
