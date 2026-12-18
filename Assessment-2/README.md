# Assessment 2 – User Authentication API

## Project Overview
A RESTful User Authentication API built using Node.js, Express.js, and MongoDB.

## Technologies Used
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT (JSON Web Token)
- bcryptjs

## Features
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Token Generation
- Duplicate Email Validation
- Required Fields Validation
- Invalid Login Validation

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login an existing user |

## How to Run

1. Install dependencies:
   `npm install`
2. Configure MongoDB URI and JWT secret in `.env`.
3. Start the server:
   `npm start`

## Server
`http://localhost:5001`

## Database
MongoDB Atlas

## Testing
All registration and login validation test cases were successfully tested using Postman.