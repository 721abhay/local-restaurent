# Deployment Plan
**Project:** Complete Restaurant Website

## 1. Infrastructure Architecture
- **Frontend Hosting:** Vercel (recommended for Next.js) or AWS Amplify.
- **Backend/API:** Next.js API Routes (Serverless) or dedicated Node.js container (AWS ECS/DigitalOcean).
- **Database:** PostgreSQL (Supabase/Neon) or MongoDB (Atlas).
- **Storage:** AWS S3 or Cloudinary for images (Menu photos, user uploads).
- **CDN:** Cloudflare or Vercel Edge Network.

## 2. Environments
- **Development (Local):** `localhost:3000`, connected to Dev DB.
- **Staging (Preview):** `staging.restaurant.com`, auto-deployed from `develop` branch.
- **Production (Live):** `restaurant.com`, deployed from `main` branch.

## 3. Deployment Pipeline (CI/CD)
1. **Commit:** Developer pushes code to GitHub.
2. **Build:** GitHub Actions builds the project and runs tests.
3. **Migrate:** Database migrations run automatically (safe-mode).
4. **Deploy:** If build/test pass, artifacts deployed to Vercel.
5. **Verify:** Smoke tests run against the live URL.

## 4. Rollback Strategy
- Immediate rollback via Vercel Dashboard to previous stable commit ID if critical error detected.
- Database backups taken daily and before major migrations.
