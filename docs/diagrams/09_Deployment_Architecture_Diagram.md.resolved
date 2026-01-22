# Deployment Architecture Diagram

```mermaid
graph TB
    subgraph "Users"
        WebUser[Web Users<br/>Desktop/Mobile]
        MobileUser[Mobile App Users<br/>iOS/Android]
        AdminUser[Admin Users]
    end
    
    subgraph "DNS & CDN Layer"
        DNS[Route 53<br/>DNS Management]
        CDN[CloudFront CDN<br/>Static Assets Distribution]
        WAF[AWS WAF<br/>Web Application Firewall]
    end
    
    subgraph "Frontend Hosting"
        S3Frontend[S3 Bucket<br/>React Build Files]
        Vercel[Vercel/Netlify<br/>Alternative Hosting]
    end
    
    subgraph "Load Balancing"
        ALB[Application Load Balancer<br/>AWS ALB / Nginx]
        SSL[SSL/TLS Certificate<br/>AWS Certificate Manager]
    end
    
    subgraph "Container Orchestration - Kubernetes/ECS"
        K8sMaster[Kubernetes Master<br/>Control Plane]
        
        subgraph "Production Cluster"
            APINode1[API Server Pod 1<br/>Node.js + Express]
            APINode2[API Server Pod 2<br/>Node.js + Express]
            APINode3[API Server Pod 3<br/>Node.js + Express]
        end
        
        subgraph "Background Services"
            Worker1[Worker Node 1<br/>Email Queue Processing]
            Worker2[Worker Node 2<br/>Reservation Reminders]
            Scheduler[Cron Jobs<br/>Scheduled Tasks]
        end
    end
    
    subgraph "Database Layer - RDS"
        PrimaryDB[(PostgreSQL Primary<br/>Write Operations)]
        ReadReplica1[(Read Replica 1<br/>Read Operations)]
        ReadReplica2[(Read Replica 2<br/>Read Operations)]
    end
    
    subgraph "Caching Layer"
        RedisCluster[Redis Cluster<br/>ElastiCache]
        RedisSentinel[Redis Sentinel<br/>High Availability]
    end
    
    subgraph "Search & Analytics"
        Elasticsearch[Elasticsearch Cluster<br/>AWS OpenSearch]
        Kibana[Kibana Dashboard<br/>Log Visualization]
    end
    
    subgraph "File Storage"
        S3Storage[S3 Bucket<br/>Images & Files]
        S3Backup[S3 Backup Bucket<br/>Database Backups]
    end
    
    subgraph "Message Queue"
        SQS[Amazon SQS<br/>Message Queue]
        SNS[Amazon SNS<br/>Notifications]
    end
    
    subgraph "Monitoring & Logging"
        CloudWatch[CloudWatch<br/>Metrics & Logs]
        Prometheus[Prometheus<br/>Metrics Collection]
        Grafana[Grafana<br/>Dashboards]
        Sentry[Sentry<br/>Error Tracking]
    end
    
    subgraph "CI/CD Pipeline"
        GitHub[GitHub Repository<br/>Source Code]
        GitHubActions[GitHub Actions<br/>CI/CD Workflows]
        DockerHub[Docker Hub<br/>Container Registry]
    end
    
    subgraph "External Services"
        Stripe[Stripe API<br/>Payments]
        SendGrid[SendGrid<br/>Emails]
        Twilio[Twilio<br/>SMS]
        GoogleMaps[Google Maps API<br/>Location Services]
    end
    
    subgraph "Staging Environment"
        StagingCluster[Staging Cluster<br/>Testing Environment]
        StagingDB[(Staging Database)]
    end
    
    %% User Connections
    WebUser --> DNS
    MobileUser --> DNS
    AdminUser --> DNS
    
    DNS --> WAF
    WAF --> CDN
    CDN --> S3Frontend
    CDN --> Vercel
    
    %% API Flow
    WebUser --> ALB
    MobileUser --> ALB
    AdminUser --> ALB
    
    ALB --> SSL
    SSL --> K8sMaster
    
    K8sMaster --> APINode1
    K8sMaster --> APINode2
    K8sMaster --> APINode3
    
    %% Database Connections
    APINode1 --> PrimaryDB
    APINode2 --> PrimaryDB
    APINode3 --> PrimaryDB
    
    APINode1 --> ReadReplica1
    APINode2 --> ReadReplica1
    APINode3 --> ReadReplica2
    
    PrimaryDB -.->|Replication| ReadReplica1
    PrimaryDB -.->|Replication| ReadReplica2
    
    %% Caching
    APINode1 --> RedisCluster
    APINode2 --> RedisCluster
    APINode3 --> RedisCluster
    
    RedisCluster --> RedisSentinel
    
    %% Search
    APINode1 --> Elasticsearch
    APINode2 --> Elasticsearch
    APINode3 --> Elasticsearch
    
    %% Storage
    APINode1 --> S3Storage
    APINode2 --> S3Storage
    APINode3 --> S3Storage
    
    PrimaryDB -.->|Automated Backup| S3Backup
    
    %% Message Queue
    APINode1 --> SQS
    Worker1 --> SQS
    Worker2 --> SQS
    
    APINode1 --> SNS
    SNS --> SendGrid
    SNS --> Twilio
    
    %% Background Jobs
    Scheduler --> Worker1
    Scheduler --> Worker2
    
    %% External Services
    APINode1 --> Stripe
    APINode2 --> Stripe
    APINode3 --> Stripe
    
    Worker1 --> SendGrid
    Worker2 --> Twilio
    
    APINode1 --> GoogleMaps
    APINode2 --> GoogleMaps
    
    %% Monitoring
    APINode1 --> CloudWatch
    APINode2 --> CloudWatch
    APINode3 --> CloudWatch
    
    CloudWatch --> Prometheus
    Prometheus --> Grafana
    
    APINode1 --> Sentry
    APINode2 --> Sentry
    APINode3 --> Sentry
    
    Elasticsearch --> Kibana
    
    %% CI/CD
    GitHub --> GitHubActions
    GitHubActions -->|Build & Test| DockerHub
    GitHubActions -->|Deploy| StagingCluster
    GitHubActions -->|Deploy| K8sMaster
    
    StagingCluster --> StagingDB
    
    style WebUser fill:#42A5F5,color:#fff
    style ALB fill:#66BB6A,color:#fff
    style APINode1 fill:#FFA726,color:#fff
    style APINode2 fill:#FFA726,color:#fff
    style APINode3 fill:#FFA726,color:#fff
    style PrimaryDB fill:#EF5350,color:#fff
    style RedisCluster fill:#FFCA28,color:#000
    style K8sMaster fill:#9C27B0,color:#fff
    style GitHub fill:#000,color:#fff
    style CloudWatch fill:#FF9800,color:#fff
```
