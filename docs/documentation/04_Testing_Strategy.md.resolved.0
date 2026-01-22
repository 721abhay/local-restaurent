# Testing Strategy
**Project:** Complete Restaurant Website

## 1. Testing Pyramid Approach

### 1.1. Unit Testing (Jest + React Testing Library)
- **Scope:** Individual components (Buttons, Inputs), Utility functions (Date formatters, Price calculators).
- **Goal:** >80% Code Coverage.
- **Example:** Verify `calculateTotal(cart)` returns correct sum with tax.

### 1.2. Integration Testing (Jest/Vitest)
- **Scope:** Interactions between components (e.g., Form submission triggering API call).
- **Goal:** Ensure modules work together.
- **Example:** Verify `ReservationForm` correctly handles success/error responses from the API.

### 1.3. End-to-End (E2E) Testing (Playwright/Cypress)
- **Scope:** Critical user flows on a real browser environment.
- **Critical Flows to Automate:**
  - Login / Signup
  - Book a Table (Complete flow)
  - Order Food (Add to cart -> Checkout)
  - Admin Menu Update

### 1.4. User Acceptance Testing (UAT)
- **Scope:** Manual testing by "client" (User) on Staging environment.
- **Goal:** Business logic verification and visual inspection.

## 2. Browser & Device Compatibility
- **Desktop:** Chrome (Latest), Firefox, Safari, Edge.
- **Mobile:** iOS Safari (iPhone 12+), Chrome for Android.
- **Tablets:** iPad Portrait/Landscape.

## 3. CI/CD Integration
- Tests auto-run on every Pull Request via OAS/GitHub Actions.
- Block merge if tests fail.
