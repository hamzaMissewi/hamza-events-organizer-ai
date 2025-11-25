# Vercel Deployment Guide with Convex

## Prerequisites

- Vercel CLI installed (`npm i -g vercel`)
- Convex CLI installed (`npm i -g convex`)

## Step 1: Set Up Convex Production Deployment

### Create a Convex Production Deployment

```bash
# Create a new production deployment
npx convex deploy

# Or create a specific production deployment
npx convex deploy --prod
```

### Get Your Production Convex URL

After deployment, you'll get a URL like:

```
https://your-project-name.convex.cloud
```

## Step 2: Update Environment Variables

### 1. Update your local `.env.local`:

```env
NODE_ENV="production"

# Production Convex deployment
CONVEX_DEPLOYMENT=prod:your-deployment-name
NEXT_PUBLIC_CONVEX_URL=https://your-deployment-name.convex.cloud

# Clerk (keep your existing keys)
CLERK_JWT_ISSUER_DOMAIN=https://your-domain.clerk.accounts.dev
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Clerk URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/

# Gemini API (keep your existing key)
GEMINI_API_KEY=AIzaSyAaEkHbjVdw6o0ESphO7is7VXSOJ_PSXOY

# Unsplash (keep your existing key)
NEXT_PUBLIC_UNSPLASH_ACCESS_KEY=2hCbi2UzvbT6fAkTjamKM_agWuh08FR8RVEsI5_7XyY
```

### 2. For Vercel Deployment, set these environment variables:

```bash
# Set up Vercel environment variables
vercel env add CONVEX_DEPLOYMENT
# When prompted, enter: prod:your-deployment-name

vercel env add NEXT_PUBLIC_CONVEX_URL
# When prompted, enter: https://your-deployment-name.convex.cloud

vercel env add CLERK_JWT_ISSUER_DOMAIN
# When prompted, enter your Clerk domain

vercel env add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
# When prompted, enter your Clerk publishable key

vercel env add CLERK_SECRET_KEY
# When prompted, enter your Clerk secret key

vercel env add GEMINI_API_KEY
# When prompted, enter your Gemini API key

vercel env add NEXT_PUBLIC_UNSPLASH_ACCESS_KEY
# When prompted, enter your Unsplash access key
```

## Step 3: Update package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "convex:dev": "convex dev",
    "convex:deploy": "convex deploy --prod"
  }
}
```

## Step 4: Create Vercel Configuration

Create `vercel.json` in your project root:

```json
{
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "env": {
    "NEXT_PUBLIC_CONVEX_URL": "@next_public_convex_url",
    "CONVEX_DEPLOYMENT": "@convex_deployment",
    "CLERK_JWT_ISSUER_DOMAIN": "@clerk_jwt_issuer_domain",
    "NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY": "@next_public_clerk_publishable_key",
    "CLERK_SECRET_KEY": "@clerk_secret_key",
    "GEMINI_API_KEY": "@gemini_api_key",
    "NEXT_PUBLIC_UNSPLASH_ACCESS_KEY": "@next_public_unsplash_access_key"
  }
}
```

## Step 5: Deploy to Vercel

### Method 1: Using Vercel CLI

```bash
# Deploy to Vercel
vercel

# For production deployment
vercel --prod
```

### Method 2: Using Git

```bash
# Push to your Git repository
git add .
git commit -m "Ready for Vercel deployment"
git push origin main

# Then connect your repository to Vercel dashboard
```

## Step 6: Post-Deployment Convex Setup

After your Vercel app is deployed:

1. **Deploy your Convex functions to production:**

```bash
npx convex deploy --prod
```

2. **Verify your Convex deployment:**

```bash
npx convex status
```

## Troubleshooting

### Common Issues:

1. **Convex connection errors:**
   - Ensure `NEXT_PUBLIC_CONVEX_URL` is set correctly in Vercel
   - Verify your Convex deployment is running

2. **Clerk authentication issues:**
   - Double-check all Clerk environment variables
   - Ensure your Clerk domain matches your deployment

3. **Build errors:**
   - Run `npm run build` locally first
   - Check for missing environment variables

### Useful Commands:

```bash
# Check Convex status
npx convex status

# View Convex logs
npx convex logs

# Redeploy Convex functions
npx convex deploy --prod

# Check Vercel deployment
vercel logs

# List Vercel environment variables
vercel env ls
```

## Production Checklist

- [ ] Convex production deployment created
- [ ] All environment variables set in Vercel
- [ ] Local build test passes (`npm run build`)
- [ ] Convex functions deployed to production
- [ ] Authentication works in production
- [ ] API endpoints function correctly

## Next Steps

After deployment:

1. Test your application thoroughly
2. Monitor Convex logs for any issues
3. Set up monitoring in Vercel dashboard
4. Configure custom domain if needed
