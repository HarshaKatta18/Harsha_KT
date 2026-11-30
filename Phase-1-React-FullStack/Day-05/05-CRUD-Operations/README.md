# CRUD Operations

## What is CRUD?

CRUD represents the four fundamental operations performed on data in most applications.

CRUD stands for:

```text
C - Create
R - Read
U - Update
D - Delete
```

Examples:

```text
Employee Management System
E-Commerce Application
Banking System
Hospital Management System
```

All perform CRUD operations on data.

---

## CRUD and HTTP Methods

| CRUD Operation | HTTP Method |
|---------------|-------------|
| Create | POST |
| Read | GET |
| Update | PUT |
| Delete | DELETE |

---

## Create Operation

Create is used to add new records.

Example:

```http
POST /employees
```

Request:

```json
{
  "name": "Harsha",
  "role": "Developer"
}
```

Response:

```json
{
  "id": 101,
  "name": "Harsha",
  "role": "Developer"
}
```

---

## Read Operation

Read retrieves existing records.

Example:

```http
GET /employees
```

Response:

```json
[
  {
    "id": 1,
    "name": "Harsha"
  }
]
```

---

## Update Operation

Update modifies an existing record.

Example:

```http
PUT /employees/1
```

Request:

```json
{
  "id": 1,
  "name": "Harsha Updated"
}
```

Response:

```json
{
  "id": 1,
  "name": "Harsha Updated"
}
```

---

## Delete Operation

Delete removes a record.

Example:

```http
DELETE /employees/1
```

Response:

```text
Record Deleted
```

---

## CRUD Flow

```text
React UI
     ↓
Axios
     ↓
REST API
     ↓
Database
     ↓
Response
     ↓
React State
     ↓
Updated UI
```

---

## Day 5 Employee Management Example

### Create Employee

```text
Employee Form
      ↓
POST Request
      ↓
Employee Added
```

---

### Read Employee

```text
Page Load
      ↓
GET Request
      ↓
Employee List Displayed
```

---

### Update Employee

```text
Edit Employee
      ↓
Prefilled Form
      ↓
PUT Request
      ↓
Employee Updated
```

---

### Delete Employee

```text
Delete Button
      ↓
DELETE Request
      ↓
Employee Removed
```

---

## React State and CRUD

After API success, state must be updated.

Create:

```js
setEmployees([
  ...employees,
  newEmployee
]);
```

Update:

```js
setEmployees(
  employees.map(...)
);
```

Delete:

```js
setEmployees(
  employees.filter(...)
);
```

Read:

```js
setEmployees(response.data);
```

---

## Real World Example

LinkedIn:

```text
Create Post
Read Feed
Update Profile
Delete Post
```

Amazon:

```text
Create Order
Read Products
Update Cart
Delete Cart Item
```

All business applications rely on CRUD operations.

---

## Advantages

- Complete data management
- Dynamic applications
- Backend integration
- Scalable architecture

---

## Summary

- CRUD consists of Create, Read, Update, and Delete operations.
- POST creates records.
- GET retrieves records.
- PUT updates records.
- DELETE removes records.
- CRUD is the foundation of almost every modern application.
- React applications commonly perform CRUD using Axios and REST APIs.