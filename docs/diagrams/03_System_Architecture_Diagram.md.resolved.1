# System Architecture Diagram

```mermaid
graph TB
    subgraph "Client Layer - Frontend"
        Web[Web Application<br/>React.js/Next.js]
        Mobile[Mobile Responsive<br/>PWA Support]
        Admin[Admin Dashboard<br/>React Admin Panel]
    end
    
    subgraph "CDN & Static Assets"
        CDN[CDN - Cloudflare<br/>Images, CSS, JS]
        Storage[Cloud Storage<br/>AWS S3 / Cloudinary<br/>Menu Images, Gallery]
    end
    
    subgraph "API Gateway & Load Balancer"
        Gateway[API Gateway<br/>Rate Limiting, Auth]
        LB[Load Balancer<br/>Nginx/AWS ALB]
    end
    
    subgraph "Application Layer - Backend"
        API[REST API Server<br/>Node.js + Express]
        Auth[Authentication Service<br/>JWT/OAuth]
        Email[Email Service<br/>SendGrid/AWS SES]
        SMS[SMS Service<br/>Twilio]
    end
    
    subgraph "Business Logic Services"
        Reservation[Reservation Service<br/>Booking Management]
        Menu[Menu Management<br/>CRUD Operations]
        Review[Review Service<br/>Rating & Comments]
        Order[Order Service<br/>Online Ordering]
        Payment[Payment Gateway<br/>Stripe/PayPal]
    end
    
    subgraph "Data Layer"
        PrimaryDB[(Primary Database<br/>PostgreSQL<br/>Reservations, Users, Orders)]
        CacheDB[(Cache Layer<br/>Redis<br/>Session, Menu Cache)]
        SearchDB[(Search Engine<br/>Elasticsearch<br/>Menu Search)]
        Analytics[(Analytics DB<br/>MongoDB<br/>User Behavior, Reviews)]
    end
    
    subgraph "External Services"
        Maps[Google Maps API<br/>Location Services]
        Social[Social Media APIs<br/>Instagram Feed]
        PaymentGW[Payment Providers<br/>Stripe, PayPal]
        EmailProv[Email Provider<br/>SendGrid]
    end
    
    subgraph "Monitoring & Logging"
        Monitor[Monitoring<br/>Prometheus/Grafana]
        Logs[Logging Service<br/>ELK Stack]
        Alerts[Alert System<br/>PagerDuty]
    end
    
    Web --> CDN
    Mobile --> CDN
    Admin --> CDN
    
    Web --> Gateway
    Mobile --> Gateway
    Admin --> Gateway
    
    CDN --> Storage
    
    Gateway --> LB
    LB --> API
    
    API --> Auth
    API --> Email
    API --> SMS
    
    API --> Reservation
    API --> Menu
    API --> Review
    API --> Order
    
    Order --> Payment
    
    Reservation --> PrimaryDB
    Menu --> PrimaryDB
    Review --> Analytics
    Order --> PrimaryDB
    
    API --> CacheDB
    Menu --> SearchDB
    
    Reservation --> Email
    Reservation --> SMS
    Order --> Email
    
    API --> Maps
    API --> Social
    Payment --> PaymentGW
    Email --> EmailProv
    
    API --> Monitor
    API --> Logs
    Monitor --> Alerts
    
    style Web fill:#42A5F5,color:#fff
    style Mobile fill:#42A5F5,color:#fff
    style Admin fill:#42A5F5,color:#fff
    style API fill:#66BB6A,color:#fff
    style PrimaryDB fill:#FFA726,color:#fff
    style CacheDB fill:#FFA726,color:#fff
    style Payment fill:#EF5350,color:#fff
```
