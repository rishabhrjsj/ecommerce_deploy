MERN Stack E-Commerce Platform
A full-featured e-commerce platform built from the ground up using the MERN stack (MongoDB, Express.js, React.js, Node.js). This project includes essential e-commerce functionalities like user authentication, product listings, a shopping cart system, and user profile management with image uploads.

✨ Features
🔐 User Authentication:

Secure user registration (Signup) and login (Signin) system.

Password hashing using bcrypt.js.

JSON Web Token (JWT) for session management and protecting routes.

Secure token storage on the frontend using localStorage.

👤 User Profile Management:

Protected profile page displaying user information (name, email).

Profile image uploads handled by multer and stored on Cloudinary.

🛍️ Product Management:

Dynamic product listing page fetching all products from the database.

Functionality for authenticated users to add new products to the store.

Includes a seeding script to populate the database with sample products.

🛒 Shopping Cart System:

Add products to a persistent shopping cart.

View all items in the cart.

Update item quantities.

Remove items from the cart.

Real-time calculation of the total cart value.

🎨 Frontend:

Clean, responsive, and minimal UI built with React.

Utilizes functional components and React Hooks (useState, useEffect, useCallback).

Client-side routing with react-router-dom.

Centralized API calls using axios.

⚙️ Backend:

Robust RESTful API built with Node.js and Express.js.

MongoDB with Mongoose for database modeling and interaction.

Middleware for authentication and handling file uploads.

🚀 Technology Stack
Frontend: React.js, React Router, Axios

Backend: Node.js, Express.js

Database: MongoDB (with Mongoose)

Authentication: JSON Web Tokens (JWT), bcrypt.js

Image Hosting: Cloudinary

File Uploads: Multermern-ecommerce/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   └── server.js
└── frontend/
    ├── src/
    │   ├── api/
    │   ├── components/
    │   ├── pages/
    │   ├── App.js
    │   └── index.js
    ├── .env
    └── package.json
📋 Prerequisites
Before you begin, ensure you have the following installed on your system:

Node.js (v14 or later)

npm (usually comes with Node.js)

MongoDB installed and running locally, or a MongoDB Atlas account for a cloud database.

A Cloudinary account for image hosting.

🛠️ Installation & Setup
Follow these steps to get your development environment set up.

1. Clone the Repository
git clone [https://github.com/your-username/mern-ecommerce.git](https://github.com/your-username/mern-ecommerce.git)
cd mern-ecommerce

2. Backend Setup
# Navigate to the backend directory
cd backend

# Install dependencies
npm install

# Create a .env file in the backend directory
touch .env

Add the following environment variables to your backend/.env file. Replace the placeholder values with your actual credentials.

# backend/.env

# MongoDB Connection String (local or from Atlas)
MONGO_URI=your_mongodb_connection_string

# JWT Secret Key (a long, random string)
JWT_SECRET=your_super_secret_jwt_key

# Port for the backend server
PORT=5000

# Cloudinary Credentials
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

3. Frontend Setup
# Navigate to the frontend directory from the root
cd frontend

# Install dependencies
npm install

# Create a .env file in the frontend directory
touch .env

Add the following environment variable to your frontend/.env file.

# frontend/.env

# URL of your backend API
REACT_APP_API_URL=http://localhost:5000/api

▶️ Running the Application
1. Start the Backend Server
Open a terminal in the backend directory and run:

npm start
# Or for development with nodemon
npm run dev

The backend server should now be running on http://localhost:5000.

2. Start the Frontend Development Server
Open a separate terminal in the frontend directory and run:

npm start

The React application will open in your browser at http://localhost:3000.

🔌 API Endpoints
Here is a list of the main API routes available.

Method

Endpoint

Description

Access

POST

/api/auth/signup

Register a new user

Public

POST

/api/auth/signin

Log in a user

Public

GET

/api/users/me

Get logged-in user's profile

Private

GET

/api/products

Fetch all products

Public

POST

/api/products

Create a new product

Private

POST

/api/products/seed

Populate DB with sample data

Public

GET

/api/cart

Get the user's shopping cart

Private

POST

/api/cart

Add an item to the cart

Private

PUT

/api/cart/:productId

Update item quantity in cart

Private

DELETE

/api/cart/:productId

Remove an item from the cart

Private

📄 License
This project is licensed under the MIT License. See the LICENSE file for details.
