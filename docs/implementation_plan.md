# Implementation Plan - Navigation & Layout Cleanup

## Goal
Ensure consistent navigation and layout across all pages by removing duplicate/mock footers and relying on the global `Footer` component defined in `src/app/layout.tsx`.

## User Review Required
None. This is a cleanup task to fix layout duplication.

## Proposed Changes

### [Pages]

#### [MODIFY] [contact/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/contact/page.tsx)
- Remove the local mock `<footer>` section.
- Ensure the page relies on the global footer from `layout.tsx`.

#### [MODIFY] [reservations/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/reservations/page.tsx)
- Check for and remove any local mock footer.

#### [MODIFY] [menu/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/menu/page.tsx)
- Check for and remove any local mock footer.

#### [MODIFY] [gallery/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/gallery/page.tsx)
- Check for and remove any local mock footer.

#### [MODIFY] [order/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/order/page.tsx)
- Check for and remove any local mock footer.

#### [MODIFY] [rewards/page.tsx](file:///c:/Users/ABHAY/local%20restaurent/restaurant-app/src/app/rewards/page.tsx)
- Check for and remove any local mock footer.

## Verification Plan

### Manual Verification
1.  **Build Check**: Run `npm run build` (or rely on `dev` server) to ensure no errors.
2.  **Visual Check**: Navigate to each page (`/contact`, `/reservations`, etc.) and confirm:
    -   There is exactly **one** footer at the bottom.
    -   The footer matches the global design (dark theme, newsletter, etc.).
