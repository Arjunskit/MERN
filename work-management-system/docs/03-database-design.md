# Database Design

## 1. Database Overview

The Work Management System uses MongoDB as its primary database.

Mongoose is used as the Object Data Modeling (ODM) library to define schemas, validate data and interact with MongoDB collections.

## 2. Database Collection

Currently implemented collection:

- users

Future planned collections:

- projects
- teams
- tasks
- notifications

These collections will be designed when their respective modules are implemented.

## 3. User Collection

The User collection stores employee and organizational account information.

### 3.1 User Schema

| Field | Data Type | Constraints | Description |
|---|---|---|---|
| _id | ObjectId | Automatically generated | Unique user identifier |
| name | String | Required | User's name |
| email | String | Required, unique, lowercase, trimmed | User's email |
| password | String | Required, minimum 8 characters, select false | Hashed password |
| role | String | Required, enum | Organizational role |
| createdAt | Date | Automatically generated | Record creation time |
| updatedAt | Date | Automatically generated | Last update time |

Mongoose timestamps are enabled.

### 3.2 Supported User Roles

The role field supports the following values:

| Role | Description |
|---|---|
| CEO | Chief Executive Officer |
| HR | Human Resources |
| PROJECT_MANAGER | Project Manager |
| EMPLOYEE | Employee |

The role determines which application resources and operations a user can access.

## 4. Password Security

Passwords are never stored as plain text.

The application uses bcryptjs to hash passwords before storing them in MongoDB.

Password handling process:

1. Receive the password.
2. Validate password requirements.
3. Hash the password using bcryptjs.
4. Store the resulting hash.
5. Verify passwords during login using bcrypt comparison.

The password field is configured with `select: false` to prevent automatic inclusion in standard Mongoose queries.

## 5. User Creation Rules

User accounts are created according to role-based permissions.

| Created By | Permitted Roles |
|---|---|
| CEO | HR, PROJECT_MANAGER, EMPLOYEE |
| HR | PROJECT_MANAGER, EMPLOYEE |
| PROJECT_MANAGER | Not permitted |
| EMPLOYEE | Not permitted |

The application also validates email uniqueness to prevent duplicate accounts.

## 6. Current Data Relationships

Currently, the application has one implemented collection: users.

No project, team or task relationships have been implemented yet.

Planned conceptual relationships:

- A project can have a project manager.
- A project can contain multiple tasks.
- A team can contain multiple employees.
- Tasks can be assigned to employees.
- Employees can participate in multiple projects.

These relationships will be finalized during the corresponding feature design.

## 7. Database Security Considerations

- Passwords must be hashed before storage.
- Email addresses must remain unique.
- Sensitive fields must not be exposed through API responses.
- Role assignments must be validated by the backend.
- Database credentials must be stored in environment variables.
- User deletion and account deactivation must follow organizational rules.

---

**Document:** Database Design  
**Project:** Work Management System  
**Version:** 1.0