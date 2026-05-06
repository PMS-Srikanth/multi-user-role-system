# Multi-Role User System API

A complete RESTful API built with Node.js, Express, and MongoDB that implements robust authentication and role-based access control (RBAC).

## Features

- **User Authentication**: Secure registration and login endpoints.
- **Password Security**: Passwords are automatically hashed using `bcryptjs` before being stored in the database.
- **Session Management**: JSON Web Tokens (JWT) are used for stateless and secure authentication.
- **Role-Based Access Control (RBAC)**: Flexible authorization middleware to protect routes based on user roles (`user`, `admin`, `moderator`).

## Tech Stack

- **Node.js** & **Express**: For the backend server and routing.
- **MongoDB** & **Mongoose**: For the database and object modeling.
- **JWT**: For secure authentication tokens.
- **Bcrypt.js**: For secure password hashing.

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) installed on your machine.
- [MongoDB](https://www.mongodb.com/) running locally or a MongoDB Atlas URI.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/PMS-Srikanth/multi-user-role-system.git
   cd multi-user-role-system
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   - Make sure you have a `.env` file in the root directory (this is usually excluded from Git via `.gitignore`).
   - Add the following variables to your `.env` file:
     ```env
     PORT=5000
     MONGO_URI=mongodb://127.0.0.1:27017/multi-role-db
     JWT_SECRET=your_super_secret_jwt_key
     ```

4. Start the server:
   ```bash
   node server.js
   ```

## API Endpoints

### Authentication

- `POST /api/auth/register`: Register a new user. You can optionally provide a `role` (e.g., `"admin"` or `"user"`).
- `POST /api/auth/login`: Login an existing user and receive a JWT.

### Protected User Routes (Require Authorization Header)

> **Note:** To access these routes, you must provide the JWT in the `Authorization` header as a Bearer token: `Authorization: Bearer <your_token>`.

- `GET /api/users/profile`: Get the logged-in user's profile. Accessible by **any** logged-in user.
- `GET /api/users/admin-dashboard`: Accessible **only** by users with the `admin` role.
- `GET /api/users/moderator-dashboard`: Accessible by users with either `admin` or `moderator` roles.

## Testing with Postman

1. **Register**: Send a POST request to `/api/auth/register` with `username`, `email`, `password`, and optionally `role`.
2. **Login**: Send a POST request to `/api/auth/login` with `email` and `password`. Copy the `token` from the response.
3. **Access Protected Route**: Send a GET request to `/api/users/profile` and add the `Authorization` header with the value `Bearer <your_token>`.
