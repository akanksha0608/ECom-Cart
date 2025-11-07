# E-Com Cart  
### Full Stack Shopping Cart Application (Built for Vibe Commerce Internship Challenge)

A simple yet functional **e-commerce cart** application built with **React (frontend)**, **Node.js + Express (backend)**, and **MongoDB Atlas (database)**.  
It allows users to browse products, add them to a cart, and perform a mock checkout with name and email input.

---

##  Tech Stack

**Frontend:** React (Create React App)  
**Backend:** Node.js + Express  
**Database:** MongoDB Atlas (via Mongoose)  
**API Type:** REST

---

##  Features

- Fetch products dynamically from MongoDB
- Add or remove products from the cart
- Calculate total price automatically
- Checkout form with **Name** and **Email**
- Displays a simple checkout receipt with total and timestamp
- Clean, modular full-stack structure

---

##  Folder Structure

ECom Cart/

 backend/
│ ├── src/
│ │ ├── controllers/
│ │ │ └── cartController.js
│ │ ├── models/
│ │ │ ├── Product.js
│ │ │ └── CartItem.js
│ │ ├── routes/
│ │ │ └── cartRoutes.js
│ │ ├── seedProducts.js
│ │ └── server.js
│ ├── .env
│ ├── package.json
│ └── README.md
│
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ │ ├── ProductList.js
│ │ │ └── Cart.js
│ │ ├── App.js
│ │ └── index.js
│ ├── package.json
│ └── README.md
│
└── README.md ← (Main GitHub README)



---

## Installation & Setup Guide

##  Clone the repository
```bash
git clone https://github.com/<your-username>/ECom-Cart.git
cd ECom-Cart


Setup the Backend
    cd backend
    npm install

Seed sample products:
    node src/seedProducts.js

Run the backend server:
    node src/server.js

Setup the Frontend
    cd ../frontend
    npm install
    npm start



API Endpoints

    GET	/api/products	Get all products
    GET	/api/cart	Get all items in cart
    POST	/api/cart	Add product to cart
    DELETE	/api/cart/:id	Remove a product from cart
    POST	/api/checkout	Complete checkou with name & email


Frontend Components

    ProductList.js → Displays available products and allows adding to cart.

    Cart.js → Shows cart items, total amount, and checkout form.

Example Checkout Response
    {
    "message": "Checkout complete",
    "total": 2499,
    "name": "Akanksha Kumari",
    "email": "akanksha@example.com",
    "timestamp": "2025-11-07T12:45:23.000Z"
    }


Author
    Akanksha Kumari
    Email: your-email@example.com
    GitHub: github.com/your-username