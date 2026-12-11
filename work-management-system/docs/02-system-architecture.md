# System Architecture

## 1. Architecture Overview

The Work Management System follows a client-server architecture.

The React frontend communicates with the Node.js and Express.js backend through REST APIs. The backend handles business logic, authentication, authorization and database operations.

MongoDB is used to store application data.

The backend follows a modular architecture that separates routes, controllers, middleware, models and configuration to improve maintainability, scalability and code reusability.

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
│   │   ├── authController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── authorizeRoles.js
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── userRoutes.js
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
- Register user management routes.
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

The User model includes:
- Name
- Email
- Password
- Role

Supported roles:
- CEO
- HR
- PROJECT_MANAGER
- EMPLOYEE

The email field is unique, and passwords are stored as bcrypt hashes.

### 3.5 Controllers

**Directory:** `src/controllers/`

Controllers handle incoming API requests, execute application logic and return HTTP responses.

Currently implemented:

**Authentication Controller (`authController.js`):**
- User registration.
- User login.
- User logout.
- Retrieve authenticated user information.

**User Controller (`userController.js`):**
- Create user accounts.
- Validate user input.
- Check for duplicate email addresses.
- Enforce user role assignment permissions.
- Hash passwords before storing them.
- Return user information without exposing passwords.

### 3.6 Middleware

**Directory:** `src/middleware/`

Middleware handles request processing before requests reach their controllers.

Currently implemented:

**Authentication Middleware (`authMiddleware.js`):**
- Extract JWT from HTTP-only cookies.
- Verify JWT validity.
- Identify the authenticated user.
- Attach authenticated user information to the request object.
- Reject unauthenticated requests.

**Authorization Middleware (`authorizeRoles.js`):**
- Accept permitted roles as arguments.
- Check the authenticated user's role.
- Allow or reject access based on role permissions.
- Return HTTP 403 when the user lacks the required permissions.

### 3.7 Routes

**Directory:** `src/routes/`

Routes define API endpoints and connect them to their corresponding controllers and middleware.

Currently implemented:

**Authentication Routes (`authRoutes.js`):**
- User registration.
- User login.
- User logout.
- Retrieve authenticated user information.

**User Routes (`userRoutes.js`):**
- Create user accounts.
- Protect user creation using authentication and role-based authorization middleware.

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

For protected requests, authentication middleware verifies the JWT cookie and identifies the user before authorization middleware checks whether the user has permission to access the requested resource.

The controller executes the business logic only after the required middleware checks have passed.

## 5. Authentication and Authorization Architecture

### 5.1 Authentication

The application uses JWT-based authentication with HTTP-only cookies.

Authentication workflow:

1. User submits login credentials.
2. Backend validates the credentials.
3. Password is verified using bcryptjs.
4. Backend generates a JWT.
5. JWT is stored in an HTTP-only cookie.
6. Authentication middleware verifies the cookie on protected requests.
7. User information is retrieved from MongoDB and attached to the request.

### 5.2 Role-Based Access Control (RBAC)

The application implements Role-Based Access Control to restrict access to application features based on user roles.

The system supports four roles:

- CEO
- HR
- PROJECT_MANAGER
- EMPLOYEE

### 5.3 User Creation Permissions

| Role | Create HR | Create Project Manager | Create Employee |
|---|---|---|---|
| CEO | Yes | Yes | Yes |
| HR | No | Yes | Yes |
| PROJECT_MANAGER | No | No | No |
| EMPLOYEE | No | No | No |

User creation is restricted to CEO and HR.

The backend checks both the authenticated user's permissions and the role they intend to assign.

### 5.4 Authorization Flow

```text
Client Request
      |
      v
Authentication Middleware
      |
      v
Authorization Middleware
      |
      v
Controller
      |
      v
Database Operation
```

Authentication verifies the identity of the user, while authorization determines whether that user has permission to perform a particular operation.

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
| User registration API | Completed |
| User login API | Completed |
| User logout API | Completed |
| JWT authentication | Completed |
| Authentication middleware | Completed |
| Role-based authorization middleware | Completed |
| Create User API | Completed |
| Create User API testing | Completed |
| React frontend integration | Pending |
| Get All Users API | Pending |

---

**Document:** System Architecture  
**Project:** Work Management System
**Version:** 1.1