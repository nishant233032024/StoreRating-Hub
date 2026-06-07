-- ====================================================================
-- DATABASE INITIALIZATION AND SEED SCHEMA FOR STORERATE HUB
-- Compatible with MySQL Engine Version 8.4+ 
-- ====================================================================

CREATE DATABASE IF NOT EXISTS storerate_hub 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE storerate_hub;

-- 1. USERS IDENTITY DATA TABLE
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(60) NOT NULL,
    email VARCHAR(120) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    address VARCHAR(400) NOT NULL,
    role ENUM('ADMIN', 'USER', 'STORE_OWNER') NOT NULL DEFAULT 'USER',
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Integrity Constraints
    CONSTRAINT unique_users_email UNIQUE (email),
    
    -- Optimized Performance Indexes
    INDEX idx_users_name (name),
    INDEX idx_users_email (email),
    INDEX idx_users_role (role),
    INDEX idx_users_address (address)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. CORPORATE STORE LOCATIONS DATA TABLE
CREATE TABLE IF NOT EXISTS stores (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    owner_id BIGINT UNSIGNED NOT NULL,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(120) NOT NULL,
    address VARCHAR(400) NOT NULL,
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Integrity Constraints
    CONSTRAINT unique_stores_email UNIQUE (email),
    CONSTRAINT fk_stores_owner 
        FOREIGN KEY (owner_id) 
        REFERENCES users(id) 
        ON DELETE RESTRICT 
        ON UPDATE CASCADE,
        
    -- Optimized Performance Indexes
    INDEX idx_stores_owner_id (owner_id),
    INDEX idx_stores_name (name),
    INDEX idx_stores_email (email),
    INDEX idx_stores_address (address)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. CONSUMER METRICS EVALUATION RATINGS TABLE
CREATE TABLE IF NOT EXISTS ratings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT UNSIGNED NOT NULL,
    store_id BIGINT UNSIGNED NOT NULL,
    rating TINYINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Integrity Constraints & Cascades
    CONSTRAINT fk_ratings_user 
        FOREIGN KEY (user_id) 
        REFERENCES users(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
    CONSTRAINT fk_ratings_store 
        FOREIGN KEY (store_id) 
        REFERENCES stores(id) 
        ON DELETE CASCADE 
        ON UPDATE CASCADE,
        
    -- Check Constraint Validation (Score Scale Boundaries 1-5)
    CONSTRAINT chk_rating_between_1_and_5 CHECK (rating BETWEEN 1 AND 5),
    
    -- Unique Composite Key (Guarantees Idempotent 1-to-1 User/Store Evaluations Mapping)
    CONSTRAINT unique_user_store_rating UNIQUE (user_id, store_id),
    
    -- Optimized Performance Indexes
    INDEX idx_ratings_user_id (user_id),
    INDEX idx_ratings_store_id (store_id),
    INDEX idx_ratings_rating (rating)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;