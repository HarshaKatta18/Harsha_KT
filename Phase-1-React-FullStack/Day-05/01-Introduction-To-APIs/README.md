# Introduction To APIs

## What is an API?

API stands for Application Programming Interface.

An API acts as a bridge that allows two applications to communicate with each other.

Example:

```text
React Application
        ↓ Request
REST API
        ↓ Response
React Application
```

The frontend sends a request to the API, and the API returns data.

---

## Real World Example

When you open LinkedIn:

```text
Frontend
     ↓
LinkedIn API
     ↓
Database
```

The profile information displayed on the screen is usually fetched through APIs.

---

## Client-Server Architecture

Modern web applications follow a Client-Server model.

### Client

The application used by the user.

Examples:

- React Application
- Mobile Application
- Browser

### Server

Processes requests and returns responses.

Examples:

- Spring Boot
- Node.js
- Django

Flow:

```text
Client
   ↓ Request
Server
   ↓ Response
Client
```

---

## What is a REST API?

REST stands for Representational State Transfer.

REST APIs use HTTP methods to perform operations on resources.

Example Resource:

```text
/employees
```

Possible Operations:

```text
GET     /employees
POST    /employees
PUT     /employees/1
DELETE  /employees/1
```

---

## HTTP Methods

### GET

Used to retrieve data.

Example:

```http
GET /employees
```

Fetch employee records.

---

### POST

Used to create new data.

Example:

```http
POST /employees
```

Create a new employee.

---

### PUT

Used to update existing data.

Example:

```http
PUT /employees/1
```

Update Employee with ID 1.

---

### DELETE

Used to delete data.

Example:

```http
DELETE /employees/1
```

Delete Employee with ID 1.

---

## Request and Response

### Request

Sent by the Client.

Example:

```http
GET /employees
```

---

### Response

Returned by the Server.

Example:

```json
[
  {
    "id": 1,
    "name": "Harsha"
  }
]
```

---

## HTTP Status Codes

### 200 OK

```text
Request Successful
```

---

### 201 Created

```text
Resource Created Successfully
```

Example:

```text
POST /employees
```

---

### 404 Not Found

```text
Resource Not Found
```

---

### 500 Internal Server Error

```text
Server-Side Error
```

---

## JSON Fundamentals

JSON stands for JavaScript Object Notation.

Most APIs exchange data using JSON.

### Object

```json
{
  "id": 1,
  "name": "Harsha"
}
```

### Array

```json
[
  {
    "id": 1,
    "name": "Harsha"
  },
  {
    "id": 2,
    "name": "Ayesha"
  }
]
```

---

## Headers

Headers provide additional information about a request or response.

Example:

```http
Content-Type: application/json
```

Meaning:

```text
Request body contains JSON data.
```

---

## Authorization

Some APIs require authentication.

Example:

```http
Authorization: Bearer token123
```

The server validates the token before processing the request.

---

## CORS

CORS stands for Cross-Origin Resource Sharing.

It allows a frontend application running on one origin to communicate with a server running on another origin.

Example:

```text
React App
http://localhost:5173

API
https://jsonplaceholder.typicode.com
```

Before certain requests, the browser may send an OPTIONS request called a Preflight Request.

---

## Day 5 Practical Example

Employee Directory Application:

```text
React
  ↓
Axios
  ↓
REST API
  ↓
JSON Response
  ↓
React State
  ↓
UI
```

---

## Summary

- APIs allow applications to communicate.
- REST APIs use HTTP methods.
- GET retrieves data.
- POST creates data.
- PUT updates data.
- DELETE removes data.
- JSON is the most common API data format.
- Requests are sent by clients and responses are returned by servers.
- Headers provide metadata.
- Authorization controls access to resources.