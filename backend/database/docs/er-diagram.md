# StoreRate Hub ER Diagram

```mermaid
erDiagram

    USERS {
        BIGINT id PK
        VARCHAR name
        VARCHAR email UK
        VARCHAR password_hash
        VARCHAR address
        ENUM role
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    STORES {
        BIGINT id PK
        BIGINT owner_id FK
        VARCHAR name
        VARCHAR email UK
        VARCHAR address
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    RATINGS {
        BIGINT id PK
        BIGINT user_id FK
        BIGINT store_id FK
        TINYINT rating
        TIMESTAMP created_at
        TIMESTAMP updated_at
    }

    USERS ||--o{ STORES : owns

    USERS ||--o{ RATINGS : submits

    STORES ||--o{ RATINGS : receives
```