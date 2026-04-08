# 🎮 Kunhua's Gaming Gear - E-Commerce Platform

## Project Overview
This is a full-stack e-commerce web application built using the MERN stack (MongoDB, Express, React, Node.js). It features a dynamic product catalog, a fully functional shopping cart, and a seamless checkout process.

## Tech Stack
* **Frontend:** React.js (Vite), CSS3
* **Backend:** Node.js, Express.js
* **Database:** MongoDB Atlas (Mongoose)

## Key Features
1. **Dynamic Catalog:** Fetches and displays products directly from the MongoDB database.
2. **Shopping Cart Logic:** Users can add items, adjust quantities, and remove products. Prices are calculated in real-time.
3. **Checkout Process:** Triggers a RESTful `DELETE` request to clear the user's cart in the database upon successful checkout.
4. **Database Seeding:** The backend automatically drops and re-seeds the database with default products upon startup to ensure consistent testing.

## How to Run the Project

### 1. Setup the Backend
1. Open terminal and navigate to the backend folder: `cd shopping-cart-backend`
2. Install dependencies: `npm install`
3. Start the server: `npm run dev`
*(Note: The server runs on port 5000 and will automatically connect to MongoDB and seed the initial data).*

### 2. Setup the Frontend
1. Open a new terminal and navigate to the frontend folder: `cd shopping-cart-frontend`
2. Install dependencies: `npm install`
3. Start the application: `npm run dev`
4. Open the provided localhost link (usually `http://localhost:5173`) in your browser.

## Database Export
A static export of the initial product data is included in the root directory as `database-export.json` per submission requirements.