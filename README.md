# ByteMe - Food Delivery Platform

A full-stack food delivery application featuring a customer-facing frontend, an admin dashboard, and a robust backend API. 

## ✨ Features

- **Customer Frontend**: A modern, responsive user interface for browsing menus, adding items to the cart, and securely placing orders.
- **Admin Dashboard**: A centralized management panel for owners to add/remove products, view incoming orders, and seamlessly update order statuses.
- **Backend API**: A secure Node.js server handling user authentication, inventory management, seamless database interactions, and Stripe payment integration.

## 🛠️ Technologies Used

- **Frontend & Admin Panel**: React.js, Vite, React Router DOM, Axios, Stripe.js
- **Backend**: Node.js, Express.js, MongoDB (Mongoose)
- **Security & Authentication**: JSON Web Tokens (JWT), Bcrypt password hashing
- **Utilities**: Multer (for file uploads), Validator

## 📁 Project Structure

This repository is organized into three main directories:

- `/frontend` - The customer-facing web application.
- `/admin` - The restaurant/store management dashboard.
- `/backend` - The RESTful API and database configuration.

## 🚀 Getting Started

Follow these instructions to set up the project locally.

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- A MongoDB database (Local instance or MongoDB Atlas).
- A Stripe account for API keys.

### Installation & Setup

**1. Clone the repository:**
```bash
git clone https://github.com/your-username/ByteMe.git
cd ByteMe
```

**2. Backend Setup:**
```bash
cd backend
npm install
```
*Create a `.env` file in the `backend` directory and configure your environment variables (e.g., `MONGO_URI`, `JWT_SECRET`, `STRIPE_SECRET_KEY`).*
```bash
npm run server
```
*The backend server will start on its configured port using Nodemon.*

**3. Frontend Setup:**
```bash
cd ../frontend
npm install
npm run dev
```
*The Vite development server will start (typically on `http://localhost:5173`).*

**4. Admin Panel Setup:**
```bash
cd ../admin
npm install
npm run dev
```
*The Vite admin development server will start (typically on `http://localhost:5174`).*

## 📄 License

This project is licensed under the ISC License.
