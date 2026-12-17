# Week 2 - Backend Development (MERN)

## Project Overview
A REST API application developed using Node.js, Express.js and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT
- bcryptjs

## Features
- User Registration and Login
- Password Hashing
- JWT Authentication
- Protected Todo Routes
- Todo CRUD Operations
- Role-Based Access Control
- Admin Dashboard
- User and Admin Roles

## API Endpoints

### Authentication
- POST /api/auth/register
- POST /api/auth/login

### Todo
- POST /api/todos
- GET /api/todos
- GET /api/todos/:id
- PUT /api/todos/:id
- DELETE /api/todos/:id

### Admin
- GET /api/admin/dashboard

## Installation

1. Run npm install
2. Configure your .env file with MongoDB URI and JWT secret.
3. Run npm run dev

## Testing
Tested using PowerShell Invoke-RestMethod.
Admin and normal user authorization verified successfully.
