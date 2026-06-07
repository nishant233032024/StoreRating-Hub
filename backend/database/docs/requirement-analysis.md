# Stage 0 — Requirement Gathering & Analysis

## Project Title

**StoreRate Hub**

---

## Problem Statement

Build a web application that allows users to discover stores and submit ratings. Store owners can monitor ratings for their stores, while administrators can manage users, stores, and platform statistics.

---

# Actors & Responsibilities

## 1. Administrator

### Responsibilities

* Manage all users
* Manage all stores
* View platform statistics
* Create store owner accounts
* Monitor ratings across the platform

---

## 2. Normal User

### Responsibilities

* Register and login
* Browse stores
* Search stores
* Submit ratings
* Update own ratings
* View previously submitted ratings

---

## 3. Store Owner

### Responsibilities

* Login
* View owned stores
* View ratings received
* View average store rating

---

# Functional Requirements

## Authentication Module

### Features

* User registration
* User login
* Password encryption using bcrypt
* JWT-based authentication
* Role-based authorization

---

## User Features

### Store Discovery

* View all stores
* Search stores by:

  * Store Name
  * Store Address

### Ratings Management

* Submit ratings for stores
* Modify previously submitted ratings
* View own ratings history

---

## Store Owner Features

### Store Analytics

* View stores owned
* View average rating of each store
* View all received ratings

---

## Admin Features

### Dashboard

* View platform statistics
* Monitor overall ratings activity

### User Management

* Create users
* Update users
* Delete users
* Assign store owners

### Store Management

* Create stores
* Update stores
* Delete stores

### Rating Monitoring

* View all ratings
* Monitor rating activity across stores

---

# Dashboard Metrics

The Administrator Dashboard should display:

| Metric                  | Description                      |
| ----------------------- | -------------------------------- |
| Total Users             | Number of registered users       |
| Total Store Owners      | Number of store owners           |
| Total Stores            | Number of stores in the platform |
| Total Ratings           | Number of submitted ratings      |
| Platform Average Rating | Average rating across all stores |

---

# Non-Functional Requirements

## Security

* Password hashing using bcrypt
* JWT authentication
* Role-based authorization
* Input validation
* Secure API endpoints

---

## Performance

* Indexed search fields
* Optimized database queries
* Pagination support for large datasets

---

## Scalability

* Layered architecture
* Repository-Service-Controller pattern
* Modular backend design
* RESTful API architecture

---

# Assumptions

* A user can rate a store only once.
* A user can update an existing rating.
* A store owner cannot modify ratings.
* An administrator has full access to platform resources.
* Every store is owned by exactly one store owner.

---

