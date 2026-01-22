# Database Schema Diagram

```mermaid
erDiagram
    USERS ||--o{ RESERVATIONS : makes
    USERS ||--o{ REVIEWS : writes
    USERS ||--o{ ORDERS : places
    USERS ||--o{ FAVORITES : has
    USERS {
        int user_id PK
        string email UK
        string password_hash
        string first_name
        string last_name
        string phone
        date date_of_birth
        int loyalty_points
        datetime created_at
        datetime updated_at
        boolean is_active
        string role
    }
    
    BRANCHES ||--o{ RESERVATIONS : receives
    BRANCHES ||--o{ MENU_ITEMS : offers
    BRANCHES ||--o{ BRANCH_HOURS : has
    BRANCHES ||--o{ TABLES : contains
    BRANCHES {
        int branch_id PK
        string branch_name
        string address
        string city
        string state
        string zip_code
        string phone
        string email
        decimal latitude
        decimal longitude
        boolean is_active
        string image_url
        text description
    }
    
    RESERVATIONS ||--o{ RESERVATION_TABLES : includes
    RESERVATIONS {
        int reservation_id PK
        int user_id FK
        int branch_id FK
        date reservation_date
        time reservation_time
        int party_size
        string status
        text special_requests
        string occasion
        datetime created_at
        datetime updated_at
        string confirmation_code
    }
    
    TABLES ||--o{ RESERVATION_TABLES : assigned
    TABLES {
        int table_id PK
        int branch_id FK
        string table_number
        int capacity
        string table_type
        boolean is_available
    }
    
    RESERVATION_TABLES {
        int reservation_table_id PK
        int reservation_id FK
        int table_id FK
    }
    
    MENU_CATEGORIES ||--o{ MENU_ITEMS : contains
    MENU_CATEGORIES {
        int category_id PK
        string category_name
        text description
        int display_order
        boolean is_active
    }
    
    MENU_ITEMS ||--o{ ORDER_ITEMS : included_in
    MENU_ITEMS ||--o{ FAVORITES : favorited
    MENU_ITEMS ||--o{ MENU_IMAGES : has
    MENU_ITEMS {
        int item_id PK
        int category_id FK
        int branch_id FK
        string item_name
        text description
        decimal price
        string image_url
        boolean is_vegetarian
        boolean is_vegan
        boolean is_gluten_free
        boolean is_spicy
        int spice_level
        text allergens
        int calories
        boolean is_available
        boolean is_featured
        datetime created_at
        datetime updated_at
    }
    
    MENU_IMAGES {
        int image_id PK
        int item_id FK
        string image_url
        boolean is_primary
        int display_order
    }
    
    ORDERS ||--o{ ORDER_ITEMS : contains
    ORDERS ||--o{ PAYMENTS : has
    ORDERS {
        int order_id PK
        int user_id FK
        int branch_id FK
        string order_type
        decimal subtotal
        decimal tax
        decimal delivery_fee
        decimal total_amount
        string status
        text delivery_address
        datetime order_date
        datetime estimated_delivery
        text special_instructions
    }
    
    ORDER_ITEMS {
        int order_item_id PK
        int order_id FK
        int item_id FK
        int quantity
        decimal unit_price
        decimal total_price
        text customizations
    }
    
    PAYMENTS {
        int payment_id PK
        int order_id FK
        decimal amount
        string payment_method
        string transaction_id
        string status
        datetime payment_date
    }
    
    REVIEWS ||--o{ REVIEW_IMAGES : includes
    REVIEWS {
        int review_id PK
        int user_id FK
        int branch_id FK
        int order_id FK
        int rating
        text review_text
        datetime visit_date
        datetime created_at
        boolean is_verified
        int helpful_count
        string response_text
        datetime response_date
    }
    
    REVIEW_IMAGES {
        int image_id PK
        int review_id FK
        string image_url
    }
    
    FAVORITES {
        int favorite_id PK
        int user_id FK
        int item_id FK
        datetime created_at
    }
    
    BRANCH_HOURS {
        int hours_id PK
        int branch_id FK
        string day_of_week
        time opening_time
        time closing_time
        boolean is_closed
    }
    
    EVENTS {
        int event_id PK
        int branch_id FK
        string event_name
        text description
        date event_date
        time start_time
        time end_time
        string image_url
        boolean is_active
    }
    
    BRANCHES ||--o{ EVENTS : hosts
    
    LOYALTY_TRANSACTIONS {
        int transaction_id PK
        int user_id FK
        int points_earned
        int points_redeemed
        string transaction_type
        datetime transaction_date
        text description
    }
    
    USERS ||--o{ LOYALTY_TRANSACTIONS : has
    
    GALLERY_IMAGES {
        int image_id PK
        string image_url
        string category
        string title
        text description
        datetime upload_date
        boolean is_active
    }
    
    GIFT_CARDS {
        int card_id PK
        string card_code UK
        decimal initial_amount
        decimal current_balance
        int purchased_by FK
        datetime purchase_date
        datetime expiry_date
        string status
    }
    
    USERS ||--o{ GIFT_CARDS : purchases
```
