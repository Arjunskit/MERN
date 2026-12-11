# System Architecture

## 1. Architecture Overview

The Work Management System follows a client-server architecture.

The React frontend communicates with the Node.js and Express.js backend through REST APIs. The backend handles business logic, authentication, authorization and database operations.

MongoDB is used to store application data.

## 2. Technology Architecture

| Layer | Technology | Responsibility |
|---|---|---|
| Frontend | React | User interface |
| Styling | Tailwind CSS | UI styling |
| Backend Runtime | Node.js | Server-side JavaScript execution |
| Backend Framework | Express.js | API development and routing |
| Database | MongoDB | Data storage |
| ODM | Mongoose | MongoDB interaction |
| Authentication | JWT | User authentication |
| Password Security | bcryptjs | Password hashing |
| Cookie Management | cookie-parser | Reading cookies from requests |

## 3. Backend Architecture

The backend follows a modular structure with separate responsibilities for configuration, models, controllers, middleware and routes.

```text
backend/
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   └── authRoutes.js
│   └── app.js
├── server.js
├── package.json
└── package-lock.json
```

### 3.1 Server Entry Point

**File:** `server.js`

Responsibilities:
- Load environment variables using dotenv.
- Import the database connection.
- Import the Express application.
- Connect to MongoDB.
- Start the HTTP server after a successful database connection.

### 3.2 Application Configuration

**File:** `src/app.js`

Responsibilities:
- Initialize the Express application.
- Configure JSON request parsing.
- Configure cookie-parser.
- Register authentication routes.
- Provide an API health-check endpoint.

### 3.3 Database Configuration

**File:** `src/config/db.js`

Responsibilities:
- Connect to MongoDB using Mongoose.
- Read the database connection string from environment variables.
- Handle database connection errors.

### 3.4 Models

**Directory:** `src/models/`

Mongoose models define the structure of application data.

Currently implemented:
- User model.

### 3.5 Controllers

**Directory:** `src/controllers/`

Controllers handle incoming API requests, execute application logic and return HTTP responses.

Currently implemented:
- User registration.
- User login.
- User logout.

### 3.6 Middleware

**Directory:** `src/middleware/`

Middleware handles request processing before requests reach their controllers.

Currently implemented:
- Authentication middleware for JWT verification and user identification.

### 3.7 Routes

**Directory:** `src/routes/`

Routes define API endpoints and connect them to their corresponding controllers and middleware.

Currently implemented:
- Authentication routes.

## 4. Request Processing Flow

A typical request follows this flow:

```text
React Frontend
      |
      v
Express Application
      |
      v
Middleware
      |
      v
API Routes
      |
      v
Controller
      |
      v
Mongoose Model
      |
      v
MongoDB
      |
      v
HTTP Response
      |
      v
React Frontend
```

For protected requests, authentication middleware verifies the JWT cookie and identifies the user before allowing the request to continue.

## 5. Authentication Architecture

The application uses JWT-based authentication with HTTP-only cookies.

1. User submits login credentials.
2. Backend validates the credentials.
3. Password is verified using bcryptjs.
4. Backend generates a JWT.
5. JWT is stored in an HTTP-only cookie.
6. Authentication middleware verifies the cookie on protected requests.
7. User information is retrieved from MongoDB.

## 6. Environment Configuration

Sensitive configuration values are stored in a backend `.env` file.

Examples:

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `JWT_EXPIRES_IN`

Environment files must not be committed to GitHub.

## 7. Current Implementation Status

| Component | Status |
|---|---|
| Express application setup | Completed |
| MongoDB connection | Completed |
| User model | Completed |
| Authentication APIs | Completed |
| JWT authentication | Completed |
| Authentication middleware | Implemented |
| Role-based authorization | In progress |
| React frontend integration | Pending |

---

**Document:** System Architecture  
**Project:** Work Management System  
**Version:** 1.0