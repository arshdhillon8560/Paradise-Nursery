# Paradise Nursery Shopping Application

A beautiful and interactive e-commerce web application for browsing and purchasing houseplants online.

## Project Overview

Paradise Nursery is a fully-featured shopping cart application built with React, Redux Toolkit, and modern web technologies. The application provides users with an intuitive shopping experience for browsing various categories of houseplants, managing their cart, and preparing for checkout.

## Features

### Landing Page
- Welcoming hero section with background imagery
- Company introduction
- "Get Started" button to begin shopping

### Product Catalog
- Multiple plant categories (Air Purifying, Low Maintenance, Flowering Plants, etc.)
- At least 6 unique plants per category
- Each plant displays:
  - High-quality thumbnail image
  - Plant name
  - Detailed description
  - Price
  - "Add to Cart" button

### Shopping Cart
- Real-time cart updates
- Dynamic cart icon with item count
- Individual item management:
  - Increase/decrease quantity
  - Remove items
  - View subtotal per item
- Total cart amount calculation
- Continue shopping option
- Checkout functionality (Coming Soon)

### Navigation
- Responsive navbar present across all pages
- Links to: Home, Plants, Cart
- Cart icon with dynamic item count

## Technologies Used

- **React 18** - UI library
- **Redux Toolkit** - State management
- **React Router DOM** - Navigation
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **LocalStorage** - Cart persistence
- **Vite** - Build tool

## Installation & Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── AboutUs.jsx
│   ├── ProductList.jsx
│   ├── CartItem.jsx
│   └── Navbar.jsx
├── redux/
│   ├── store.js
│   └── CartSlice.jsx
├── App.jsx
├── App.css
└── main.tsx
```

## Key Functionalities

- **Add to Cart**: Adds products to cart and disables button to prevent duplicates
- **Cart Management**: Increase, decrease, or remove items from cart
- **Persistent Storage**: Cart data persists using localStorage
- **Dynamic Updates**: Real-time updates to cart count and totals
- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices

## Future Enhancements

- Payment gateway integration
- User authentication
- Order history
- Plant care guides
- Wishlist functionality
- Product reviews and ratings

## Author

Paradise Nursery Shopping Application - Final Project

---

© 2024 Paradise Nursery. All rights reserved.
