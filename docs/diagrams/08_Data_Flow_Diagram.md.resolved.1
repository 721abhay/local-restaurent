# Data Flow Diagram

```mermaid
graph LR
    subgraph "User Interface Layer"
        UI[User Browser/App]
    end
    
    subgraph "Client-Side State Management"
        Redux[Redux Store]
        LocalCache[Local Cache/Storage]
    end
    
    subgraph "API Communication"
        APIClient[API Client/Axios]
        Auth[Auth Interceptor]
    end
    
    subgraph "Backend API Layer"
        APIGateway[API Gateway]
        Controllers[Controllers Layer]
        Middleware[Middleware<br/>Auth, Validation, Logging]
    end
    
    subgraph "Business Logic Layer"
        Services[Service Layer]
        Validators[Data Validators]
        Transformers[Data Transformers]
    end
    
    subgraph "Data Access Layer"
        Repositories[Repository Pattern]
        ORM[ORM - Sequelize/Prisma]
    end
    
    subgraph "Data Storage"
        Database[(PostgreSQL<br/>Primary Database)]
        Cache[(Redis Cache)]
        SearchIndex[(Elasticsearch)]
        FileStorage[(S3 Storage)]
    end
    
    subgraph "External Services"
        EmailService[Email Service]
        SMSService[SMS Service]
        PaymentGateway[Payment Gateway]
        MapsAPI[Google Maps API]
    end
    
    %% User Actions Flow
    UI -->|1. User Action<br/>Make Reservation| Redux
    Redux -->|2. Dispatch Action| APIClient
    APIClient -->|3. HTTP Request<br/>POST /reservations| Auth
    Auth -->|4. Add JWT Token| APIGateway
    
    APIGateway -->|5. Route Request| Middleware
    Middleware -->|6. Validate & Authorize| Controllers
    Controllers -->|7. Business Logic| Services
    
    Services -->|8. Check Availability| Repositories
    Repositories -->|9. Query| ORM
    ORM -->|10. SQL Query| Database
    
    Database -->|11. Return Data| ORM
    ORM -->|12. Transform| Repositories
    Repositories -->|13. Return| Services
    
    Services -->|14. Process Logic| Validators
    Validators -->|15. Validate Data| Services
    
    Services -->|16. Create Reservation| Repositories
    Repositories -->|17. Insert| ORM
    ORM -->|18. SQL Insert| Database
    
    Database -->|19. Confirm Insert| ORM
    ORM -->|20. Return Result| Repositories
    Repositories -->|21. Return| Services
    
    Services -->|22. Send Confirmation| EmailService
    Services -->|23. Send SMS| SMSService
    
    Services -->|24. Return Success| Controllers
    Controllers -->|25. Format Response| APIGateway
    APIGateway -->|26. HTTP Response<br/>200 OK| APIClient
    
    APIClient -->|27. Update State| Redux
    Redux -->|28. Re-render UI| UI
    
    %% Caching Flow
    APIClient -.->|Check Cache First| LocalCache
    LocalCache -.->|Cache Hit| Redux
    
    Services -.->|Cache Query| Cache
    Cache -.->|Return Cached| Services
    
    Services -.->|Update Cache| Cache
    
    %% Search Flow
    Services -->|Index Menu Items| SearchIndex
    SearchIndex -->|Search Results| Services
    
    %% File Upload Flow
    UI -->|Upload Image| APIClient
    APIClient -->|POST /upload| Controllers
    Controllers -->|Process Upload| Services
    Services -->|Store File| FileStorage
    FileStorage -->|Return URL| Services
    Services -->|Save URL| Database
    
    %% Payment Flow
    UI -->|Initiate Payment| APIClient
    APIClient -->|Payment Request| Controllers
    Controllers -->|Process Payment| Services
    Services -->|Charge Customer| PaymentGateway
    PaymentGateway -->|Payment Status| Services
    Services -->|Update Order| Database
    
    style UI fill:#42A5F5,color:#fff
    style Redux fill:#9C27B0,color:#fff
    style APIGateway fill:#66BB6A,color:#fff
    style Services fill:#FFA726,color:#fff
    style Database fill:#EF5350,color:#fff
    style Cache fill:#FFCA28,color:#000
    style EmailService fill:#26C6DA,color:#fff
    style PaymentGateway fill:#EC407A,color:#fff
```
