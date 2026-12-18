
# Notes App Backend

## Project Overview
The Notes App Backend is a RESTful API developed using Node.js, Express.js, and MongoDB. It allows users to register, log in, and manage their personal notes securely.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (JSON Web Token)
- bcryptjs
- Postman

## Features
- User Registration
- User Login
- Password Hashing using bcryptjs
- JWT Authentication
- Create Notes
- View All Notes
- View Single Note
- Update Notes
- Delete Notes
- Protected Routes
- User-specific Notes Management

## Project Structure
```text
Mini-Project/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   └── noteController.js
├── middleware/
│   └── authMiddleware.js
├── models/
│   ├── User.js
│   └── Note.js
├── routes/
│   ├── authRoutes.js
│   └── noteRoutes.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── README.md
└── server.js
```

## Installation

1. Clone the repository.
2. Open the Mini-Project folder.
3. Install dependencies:

```bash
npm install
```

4. Create a `.env` file and configure:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

5. Start the server:

```bash
npm run dev
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register a new user |
| POST | /api/auth/login | Login user |

### Notes

All note routes require JWT authentication through the Bearer Token.

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/notes | Create a note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get a single note |
| PUT | /api/notes/:id | Update a note |
| DELETE | /api/notes/:id | Delete a note |

## Testing

All API endpoints were tested using Postman.

The following operations were successfully tested:
- User Registration
- User Login
- Create Note
- Get All Notes
- Get Single Note
- Update Note
- Delete Note

## Security
- Passwords are hashed before storing in MongoDB.
- JWT is used for authentication.
- Protected routes prevent unauthorized access.
- Users can access only their own notes.

## Conclusion
This project demonstrates backend development using Node.js, Express.js, MongoDB, and JWT authentication. It implements complete CRUD operations and secure user authentication.
