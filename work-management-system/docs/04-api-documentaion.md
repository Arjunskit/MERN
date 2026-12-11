# API Documentation

## 1. Overview

The Work Management System backend provides RESTful APIs using Node.js and Express.js.

Base URL:

```text
http://localhost:3000
```

API requests use JSON for request and response bodies.

Protected endpoints use JWT authentication through HTTP-only cookies.

## 2. Authentication APIs

Base path: `/api/auth`

### 2.1 Register User

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/register` |
| Authentication | Depends on registration policy |
| Description | Register an account |

### 2.2 Login

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/login` |
| Authentication | Not required |
| Description | Authenticate a user |

### 2.3 Logout

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/auth/logout` |
| Authentication | Required |
| Description | Clear the authentication cookie |

### 2.4 Get Current User

| Property | Value |
|---|---|
| Method | GET |
| Endpoint | `/api/auth/me` |
| Authentication | Required |
| Description | Retrieve authenticated user information |

## 3. User Management APIs

Base path: `/api/users`

### 3.1 Create User

| Property | Value |
|---|---|
| Method | POST |
| Endpoint | `/api/users/create-user` |
| Authentication | Required |
| Authorization | CEO, HR |
| Description | Create a new user account |

#### Request Body

```json
{
  "name": "John",
  "email": "john@company.com",
  "password": "password123",
  "role": "EMPLOYEE"
}
```

#### Success Response

HTTP Status: `201 Created`

```json
{
  "message": "User created successfully",
  "user": {
    "id": "user_id",
    "name": "John",
    "email": "john@company.com",
    "role": "EMPLOYEE"
  }
}
```

#### Error Responses

| Status | Description |
|---|---|
| 400 | Invalid input or invalid role |
| 401 | Authentication required |
| 403 | Insufficient permissions |
| 409 | Email already registered |
| 500 | Internal server error |

### 3.2 Planned User Management APIs

| Method | Endpoint | Purpose | Status |
|---|---|---|---|
| GET | `/api/users` | Retrieve users | Planned |
| GET | `/api/users/:id` | Retrieve a specific user | Planned |
| PATCH | `/api/users/:id` | Update user information | Planned |
| DELETE | `/api/users/:id` | Deactivate or remove a user | Planned |

## 4. HTTP Status Codes

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 409 | Conflict |
| 500 | Internal Server Error |

## 5. API Security

- Protected APIs require valid authentication.
- Authorization is enforced using role-based middleware.
- Passwords are hashed before database storage.
- Password fields are excluded from user responses.
- JWT is stored in an HTTP-only cookie.
- Sensitive configuration values are stored in environment variables.

## 6. API Documentation Maintenance

Every new API should document:

- HTTP method.
- Endpoint.
- Authentication requirements.
- Authorization requirements.
- Request parameters and body.
- Successful response.
- Possible error responses.

---

**Document:** API Documentation  
**Project:** Work Management System  
**Version:** 1.0