# Security Plan
**Project:** Complete Restaurant Website

## 1. Authentication & Authorization
- **JWT Implementation:** Short-lived access tokens (15m) and secure HTTP-only refresh tokens (7d).
- **Role-Based Access Control (RBAC):**
  - `GUEST`: Public access.
  - `USER`: Manage own profile, orders, reservations.
  - `STAFF`: View orders, manage reservations.
  - `ADMIN`: Full system access, menu management, user management.

## 2. Data Protection
- **Encryption at Rest:** Database volumes encrypted (AES-256).
- **Encryption in Transit:** All traffic forced over HTTPS (TLS 1.2+).
- **Sensitive Data:** User passwords hashed using Argon2 or Bcrypt. Credit card data *never* stored locally; tokens only via Stripe/PayPal.

## 3. Input Validation & Sanitization
- **Backend:** Zod/Joi validation schemas for all API inputs to prevent injection attacks (SQLi, NoSQLi).
- **Frontend:** React Hook Form validation for immediate user feedback.
- **XSS Prevention:** React's automatic escaping + Content Security Policy (CSP) headers.

## 4. Infrastructure Security
- **Firewall:** WAF (Web Application Firewall) enabled on Load Balancer/CDN (e.g., Cloudflare) to block DDOS and common exploits.
- **Environment Variables:** Secrets managed via `.env` files, never committed to Git.
- **Rate Limiting:** API rate limiting (Redis-based) to prevent abuse (e.g., 100 req/min per IP).

## 5. Compliance
- **GDPR/CCPA:** "Right to be forgotten" implementation (Delete Account feature).
- **PCI-DSS:** Compliance via 3rd party payment processor (Stripe elements).
