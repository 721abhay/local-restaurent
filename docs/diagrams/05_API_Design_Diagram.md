# API Design Diagram

```mermaid
graph TB
    subgraph "Authentication APIs"
        A1[POST /api/auth/register<br/>Create new user account]
        A2[POST /api/auth/login<br/>User login with JWT]
        A3[POST /api/auth/logout<br/>Invalidate token]
        A4[POST /api/auth/refresh<br/>Refresh access token]
        A5[POST /api/auth/forgot-password<br/>Send reset email]
        A6[POST /api/auth/reset-password<br/>Reset password with token]
    end
    
    subgraph "User Management APIs"
        U1[GET /api/users/profile<br/>Get user profile]
        U2[PUT /api/users/profile<br/>Update user profile]
        U3[GET /api/users/favorites<br/>Get favorite dishes]
        U4[POST /api/users/favorites<br/>Add to favorites]
        U5[DELETE /api/users/favorites/:id<br/>Remove favorite]
        U6[GET /api/users/loyalty<br/>Get loyalty points]
    end
    
    subgraph "Menu APIs"
        M1[GET /api/menu<br/>Get all menu items<br/>Query: category, dietary, branch]
        M2[GET /api/menu/:id<br/>Get specific dish details]
        M3[GET /api/menu/categories<br/>Get all categories]
        M4[GET /api/menu/featured<br/>Get featured dishes]
        M5[GET /api/menu/search<br/>Search menu items<br/>Query: keyword, filters]
        M6[POST /api/menu<br/>Admin: Create menu item]
        M7[PUT /api/menu/:id<br/>Admin: Update menu item]
        M8[DELETE /api/menu/:id<br/>Admin: Delete menu item]
    end
    
    subgraph "Reservation APIs"
        R1[POST /api/reservations<br/>Create new reservation]
        R2[GET /api/reservations<br/>Get user reservations]
        R3[GET /api/reservations/:id<br/>Get specific reservation]
        R4[PUT /api/reservations/:id<br/>Modify reservation]
        R5[DELETE /api/reservations/:id<br/>Cancel reservation]
        R6[GET /api/reservations/availability<br/>Check table availability<br/>Query: date, time, party_size, branch]
        R7[POST /api/reservations/:id/confirm<br/>Confirm reservation]
        R8[GET /api/reservations/upcoming<br/>Get upcoming reservations]
    end
    
    subgraph "Branch/Location APIs"
        B1[GET /api/branches<br/>Get all branches]
        B2[GET /api/branches/:id<br/>Get branch details]
        B3[GET /api/branches/:id/hours<br/>Get branch hours]
        B4[GET /api/branches/nearest<br/>Find nearest branch<br/>Query: lat, lng]
        B5[GET /api/branches/:id/menu<br/>Get branch-specific menu]
    end
    
    subgraph "Review APIs"
        RV1[GET /api/reviews<br/>Get all reviews<br/>Query: branch_id, rating, sort]
        RV2[POST /api/reviews<br/>Submit a review]
        RV3[GET /api/reviews/:id<br/>Get specific review]
        RV4[PUT /api/reviews/:id<br/>Update review]
        RV5[DELETE /api/reviews/:id<br/>Delete review]
        RV6[POST /api/reviews/:id/helpful<br/>Mark review helpful]
        RV7[POST /api/reviews/:id/response<br/>Admin: Respond to review]
    end
    
    subgraph "Order APIs"
        O1[POST /api/orders<br/>Create new order]
        O2[GET /api/orders<br/>Get user orders]
        O3[GET /api/orders/:id<br/>Get order details]
        O4[PUT /api/orders/:id/status<br/>Update order status]
        O5[POST /api/orders/:id/cancel<br/>Cancel order]
        O6[GET /api/orders/:id/track<br/>Track order status]
    end
    
    subgraph "Payment APIs"
        P1[POST /api/payments/create-intent<br/>Create payment intent]
        P2[POST /api/payments/confirm<br/>Confirm payment]
        P3[GET /api/payments/:id<br/>Get payment details]
        P4[POST /api/payments/refund<br/>Process refund]
    end
    
    subgraph "Gallery APIs"
        G1[GET /api/gallery<br/>Get gallery images<br/>Query: category, limit]
        G2[GET /api/gallery/:id<br/>Get specific image]
        G3[POST /api/gallery<br/>Admin: Upload image]
        G4[DELETE /api/gallery/:id<br/>Admin: Delete image]
    end
    
    subgraph "Event APIs"
        E1[GET /api/events<br/>Get all events<br/>Query: branch_id, upcoming]
        E2[GET /api/events/:id<br/>Get event details]
        E3[POST /api/events/booking<br/>Book event/catering]
    end
    
    subgraph "Gift Card APIs"
        GC1[POST /api/gift-cards<br/>Purchase gift card]
        GC2[GET /api/gift-cards/:code<br/>Check gift card balance]
        GC3[POST /api/gift-cards/redeem<br/>Redeem gift card]
    end
    
    subgraph "Newsletter APIs"
        N1[POST /api/newsletter/subscribe<br/>Subscribe to newsletter]
        N2[POST /api/newsletter/unsubscribe<br/>Unsubscribe]
    end
    
    subgraph "Contact APIs"
        C1[POST /api/contact<br/>Send contact form]
        C2[POST /api/feedback<br/>Submit feedback]
    end
    
    subgraph "Admin Analytics APIs"
        AN1[GET /api/admin/analytics/reservations<br/>Reservation statistics]
        AN2[GET /api/admin/analytics/orders<br/>Order statistics]
        AN3[GET /api/admin/analytics/revenue<br/>Revenue reports]
        AN4[GET /api/admin/analytics/popular-items<br/>Popular menu items]
    end
    
    style A1 fill:#E8F5E9
    style A2 fill:#E8F5E9
    style M1 fill:#E3F2FD
    style R1 fill:#FFF3E0
    style O1 fill:#FCE4EC
    style P1 fill:#F3E5F5
    style RV2 fill:#E0F2F1
```
