# Testing Documentation

## 1. Testing Overview

The Work Management System backend is tested using Postman.

API testing verifies:

- Authentication.
- Authorization.
- Input validation.
- User creation.
- Database operations.
- Error handling.
- API response correctness.

## 2. Testing Environment

| Tool | Purpose |
|---|---|
| Postman | API testing |
| Node.js | Backend runtime |
| Express.js | API execution |
| MongoDB | Database |
| Mongoose | Database interaction |

Local API base URL:

```text
http://localhost:3000
```

## 3. User Creation API Testing

Endpoint:

```http
POST /api/users/create-user
```

Authentication: Required.

Authorized roles: CEO and HR, subject to user creation restrictions.

### 3.1 Successful Test Cases

| ID | Test Scenario | Expected Status | Result |
|---|---|---|---|
| TC01 | CEO creates HR | 201 | Passed |
| TC02 | CEO creates Employee | 201 | Passed |
| TC03 | HR creates Employee | 201 | Passed |
| TC04 | HR creates Project Manager | 201 | Passed |

### 3.2 Authorization Test Cases

| ID | Test Scenario | Expected Status | Result |
|---|---|---|---|
| TC05 | HR attempts to create CEO | 403 | Passed |
| TC06 | Employee attempts to create user | 403 | Passed |
| TC07 | Project Manager attempts to create user | 403 | Passed |
| TC08 | Request without authentication | 401 | Passed |

### 3.3 Input Validation Test Cases

| ID | Test Scenario | Expected Status | Result |
|---|---|---|---|
| TC09 | Missing required field | 400 | Passed |
| TC10 | Invalid email format | 400 | Passed |
| TC11 | Password shorter than 8 characters | 400 | Passed |
| TC12 | Invalid role | 400 | Passed |
| TC13 | Duplicate email | 409 | Passed |
| TC14 | Empty or whitespace-only name | 400 | Passed |
| TC15 | Password containing only spaces | 400 | Passed |
| TC16 | Invalid input data types | 400 | Passed |

## 4. Test Results Summary

| Category | Total Tests | Passed |
|---|---:|---:|
| Successful operations | 4 | 4 |
| Authorization | 4 | 4 |
| Input validation | 8 | 8 |
| **Total** | **16** | **16** |

Overall result: All 16 Create User API test cases passed.

## 5. Security Testing Considerations

The following checks are included in the user creation testing:

- Unauthenticated requests must be rejected.
- Unauthorized roles must not create users.
- HR must not create CEO accounts.
- Duplicate email addresses must be rejected.
- Passwords must not appear in API responses.
- Passwords must be stored as bcrypt hashes.
- Invalid input types must be rejected.

## 6. Future Testing

Additional testing will be performed as new modules are developed.

Planned testing areas:

- User retrieval.
- User updates.
- User deactivation.
- Project management.
- Team management.
- Task assignment.
- Task status updates.
- Frontend and backend integration.
- Pagination and filtering.
- API security and access-control edge cases.

---

**Document:** Testing Documentation  
**Project:** Work Management System  
**Version:** 1.0