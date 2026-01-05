# Hisense SEA Loyalty H5 - Product Requirements Document (PRD)

## 1. Project Overview

**Project Name:** Hisense SEA Loyalty H5
**Target Audience:** Hisense customers in the Southeast Asia (SEA) market.
**Goal:** To create a mobile-first web application (H5) that allows users to register products, earn points, and redeem rewards, thereby increasing user engagement and brand loyalty.

## 2. Core Features

### 2.1 User Authentication

* **Registration:** Users can sign up using their email address or phone number.

* **Login:** Secure login with email/phone and password.

* **Profile Management:** Users can update their personal information (name, address for delivery).

### 2.2 Home Page

* **Banner:** Promotional slides (e.g., new arrivals, special events).

* **Points Overview:** Display current user points prominently.

* **Quick Actions:** Shortcuts to "Daily Check-in", "Redeem", "Register Product".

* **Featured Rewards:** Highlight popular redeemable items.

### 2.3 Daily Check-in (Sign-in)

* **Daily Reward:** Users earn a fixed amount of points for checking in daily.

* **Streak Bonus:** Extra points for continuous check-ins (e.g., 7 days streak).

* **Visual Feedback:** Calendar or progress bar showing check-in status.

### 2.4 Product Registration (Earn Points)

* **Input:** Users input the Serial Number (SN) of their purchased Hisense product.

* **Validation:** System validates the SN (mock validation for now, or admin verification).

* **Reward:** Points are awarded based on the product model/value.

* **History:** List of registered products.

### 2.5 Rewards Store (Redeem Points)

* **Product Listing:** Display available rewards (Virtual: Phone Top-ups, Vouchers; Physical: Merchandise).

* **Filtering:** Filter by category or points range.

* **Product Details:** Description, images, points cost, stock status.

* **Redemption Flow:**

  1. Select item.
  2. Confirm details (shipping address for physical, phone number for virtual).
  3. Deduct points.
  4. Create order.

### 2.6 User Dashboard (Personal Center)

* **Points History:** Detailed log of points earned (check-in, product reg) and spent.

* **Redemption History:** Status of past orders (Pending, Shipped, Completed).

* **Settings:** Language selection (English default), Logout.

### 2.7 Admin Dashboard (Basic)

* **Inventory Management:** Add/Edit/Remove redeemable items.

* **Stock Control:** Adjust stock levels.

* **Order Management:** View and update status of redemption orders.

## 3. User Experience (UX)

* **Mobile First:** Designed specifically for mobile screens.

* **Responsive:** Adapts to various screen sizes.

* **Language:** Primary interface in English.

## 4. Business Logic Rules

* **Points Validity:** Points do not expire (MVP).

* **Stock Limit:** Cannot redeem if out of stock.

* **Insufficient Points:** Cannot redeem if points < cost.

