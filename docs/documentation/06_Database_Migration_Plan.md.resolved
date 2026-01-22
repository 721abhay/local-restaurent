# Database Migration Plan
**Project:** Complete Restaurant Website

## 1. Schema Management Tool
- We will use **Prisma** (if SQL) or **Mongoose** (if NoSQL) for schema definitions.
- For SQL (PostgreSQL), `prisma migrate` manages version control of the database structure.

## 2. Migration Workflow
1. **Develop:** Developer changes `schema.prisma` locally.
2. **Generate:** Run `npx prisma migrate dev --name <descriptive_name>` to create SQL migration file.
3. **Review:** SQL file committed to Git and reviewed in PR.
4. **Staging:** CI/CD runs `npx prisma migrate deploy` on Staging DB.
5. **Production:** CI/CD runs `npx prisma migrate deploy` on Production DB *before* app deployment.

## 3. Data Safety
- **Backups:** Full database dump performed automatically before any migration in Production.
- **Non-Destructive:** Migrations must be additive (e.g., adding columns) where possible. Deletions require manual approval and separate script.
- **Seeding:** `seed.ts` script maintains lookup tables (e.g., Categories, Tags, default Admin user) across environments.
