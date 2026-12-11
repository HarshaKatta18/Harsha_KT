# Swagger UI, OpenAPI and ReDoc

## 1. Introduction

FastAPI automatically generates API documentation from endpoint definitions, Python type annotations, and Pydantic models.

Three important concepts are:

1. OpenAPI
2. Swagger UI
3. ReDoc

These technologies help developers understand, document, and test REST APIs.

---

## 2. What is OpenAPI?

OpenAPI is a standard specification used to describe HTTP APIs.

It defines:

- Available API endpoints
- HTTP methods
- Path parameters
- Query parameters
- Request bodies
- Response structures
- HTTP status codes
- Authentication requirements

OpenAPI provides a machine-readable description of an API.

### Example

Suppose we create:

```python
@app.get("/employees")
def get_employees():
    return []
```

FastAPI generates an OpenAPI description for this endpoint.

A simplified example:

```json
{
  "paths": {
    "/employees": {
      "get": {
        "summary": "Get Employees",
        "responses": {
          "200": {
            "description": "Successful Response"
          }
        }
      }
    }
  }
}
```

The actual OpenAPI document contains additional metadata and schema information.

---

## 3. What is Swagger UI?

Swagger UI is an interactive API documentation interface.

It reads the OpenAPI specification and displays API endpoints in a browser.

Developers can:

- View available endpoints
- Inspect request parameters
- Enter JSON request bodies
- Execute HTTP requests
- View response bodies
- Check HTTP status codes
- Explore validation schemas

### FastAPI Swagger URL

When the application runs locally:

http://127.0.0.1:8000/docs

### Example

Swagger UI displays:

```text
GET    /employees
GET    /employees/{employee_id}
POST   /employees
PUT    /employees/{employee_id}
DELETE /employees/{employee_id}
```

Developers can test these endpoints directly.

---

## 4. What is ReDoc?

ReDoc is another API documentation interface.

Like Swagger UI, ReDoc reads the OpenAPI specification.

However, ReDoc primarily focuses on presenting organized, readable API documentation.

### FastAPI ReDoc URL

http://127.0.0.1:8000/redoc

ReDoc is useful for:

- Reading endpoint descriptions
- Reviewing request schemas
- Reviewing response schemas
- Understanding API structure
- Exploring API documentation

Unlike Swagger UI, the standard ReDoc interface does not provide the same interactive Try it out functionality.

---

## 5. OpenAPI vs Swagger UI vs ReDoc

| Feature | OpenAPI | Swagger UI | ReDoc |
|---------|---------|------------|-------|
| Type | API specification | Documentation interface | Documentation interface |
| Purpose | Describe APIs | Display and test APIs | Display API documentation |
| Format | JSON or YAML | Web interface | Web interface |
| Interactive Testing | No | Yes | Generally no |
| Machine Readable | Yes | Uses OpenAPI | Uses OpenAPI |
| FastAPI URL | `/openapi.json` | `/docs` | `/redoc` |

### Easy Memory Trick

```text
OpenAPI
    |
    | Describes the API
    v
Swagger UI
    |
    | Displays and tests APIs

ReDoc
    |
    | Displays readable documentation
```

---

## 6. How FastAPI Connects Them

FastAPI automatically generates an OpenAPI specification.

Swagger UI and ReDoc use that specification to display API documentation.

### Execution Flow

```text
FastAPI Python Code
        |
        v
Endpoint Definitions
        |
        v
Pydantic Models
        |
        v
OpenAPI Specification
        |
        +------------------+
        |                  |
        v                  v
    Swagger UI           ReDoc
        |                  |
        v                  v
   View and Test       View and Read
```

### Important

Swagger UI and ReDoc do not implement the API.

They provide interfaces for exploring an API implemented by FastAPI.

---

## 7. FastAPI Documentation URLs

FastAPI provides three documentation-related endpoints by default.

| URL | Purpose |
|-----|---------|
| `/docs` | Swagger UI |
| `/redoc` | ReDoc |
| `/openapi.json` | OpenAPI specification |

Examples:

http://127.0.0.1:8000/docs

http://127.0.0.1:8000/redoc

http://127.0.0.1:8000/openapi.json

These URLs are available while the FastAPI server is running, unless documentation endpoints have been disabled or customized.

---

## 8. API Metadata

FastAPI allows developers to configure application information.

Example:

```python
from fastapi import FastAPI

app = FastAPI(
    title="Employee Management API",
    description="REST API for managing employee records",
    version="1.0.0"
)
```

### Title

```python
title="Employee Management API"
```

Defines the API name.

### Description

```python
description="REST API for managing employee records"
```

Explains the purpose of the API.

### Version

```python
version="1.0.0"
```

Defines the documented API version.

This information appears in the generated OpenAPI specification and documentation interfaces.

---

## 9. Endpoint Documentation

FastAPI supports endpoint metadata such as:

- Summary
- Description
- Tags
- Response descriptions
- Status codes

### Example

```python
@app.get(
    "/employees",
    summary="Retrieve Employees",
    description="Returns all employee records",
    tags=["Employees"]
)
def get_employees():
    return []
```

Swagger UI displays this information alongside the endpoint.

---

## 10. What are Tags?

Tags organize related API endpoints.

Example:

```python
@app.get(
    "/employees",
    tags=["Employees"]
)
```

```python
@app.get(
    "/departments",
    tags=["Departments"]
)
```

Swagger UI groups these endpoints by their tags.

### APIRouter Tags

Our Employee Management API uses:

```python
router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)
```

This groups employee endpoints under the Employees section.

---

## 11. How Pydantic Models Appear in Swagger

Suppose we define:

```python
from pydantic import BaseModel, EmailStr

class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    role: str
    department: str
```

And use:

```python
@app.post("/employees")
def create_employee(employee: EmployeeCreate):
    return employee
```

FastAPI includes the EmployeeCreate schema in its OpenAPI specification.

Swagger UI can display:

```text
EmployeeCreate
    |
    | name
    | email
    | role
    | department
```

It also shows which fields are required and their validation constraints.

---

## 12. Request and Response Schemas

OpenAPI describes the expected request and response structures.

### Request Schema

Defines the data accepted by an endpoint.

Example:

```python
employee: EmployeeCreate
```

### Response Schema

Defines the data returned by an endpoint.

Example:

```python
response_model=EmployeeResponse
```

### Complete Example

```python
@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=201
)
def create_employee(employee: EmployeeCreate):
    ...
```

Swagger UI documents:

- POST endpoint
- Request body schema
- Response schema
- Success status code
- Validation error responses

---

## 13. Testing GET Requests Using Swagger UI

Suppose we want to retrieve all employees.

Endpoint:

```http
GET /employees
```

### Steps

1. Open Swagger UI.
2. Expand GET `/employees`.
3. Click Try it out.
4. Enter optional query parameters if needed.
5. Click Execute.
6. Inspect the response.

Expected:

```text
200 OK
```

Response:

```json
[
  {
    "id": 1,
    "name": "Harsha",
    "email": "harsha@example.com",
    "role": "Software Engineer",
    "department": "Development"
  }
]
```

---

## 14. Testing POST Requests Using Swagger UI

Endpoint:

```http
POST /employees
```

### Steps

1. Expand POST `/employees`.
2. Click Try it out.
3. Enter a JSON request body.
4. Click Execute.
5. Inspect the response.

Example:

```json
{
  "name": "Pragya",
  "email": "pragya@example.com",
  "role": "Frontend Developer",
  "department": "Development"
}
```

Expected:

```text
201 Created
```

The response contains the created employee and its backend-generated ID.

---

## 15. Testing Validation Errors

Swagger UI is useful for testing invalid requests.

### Invalid Email

Request:

```json
{
  "name": "Harsha",
  "email": "invalid-email",
  "role": "Developer",
  "department": "Development"
}
```

Expected:

```text
422 Unprocessable Content
```

### Duplicate Email

If the email already exists:

```text
409 Conflict
```

### Employee Not Found

Request:

```http
GET /employees/999
```

Expected:

```text
404 Not Found
```

These tests help verify that the API handles invalid requests correctly.

---

## 16. What is openapi.json?

FastAPI generates a JSON document describing the API.

It is available at:

http://127.0.0.1:8000/openapi.json

The document contains information such as:

```text
API Information
API Paths
HTTP Methods
Parameters
Request Bodies
Response Schemas
Validation Schemas
```

### Why Is It Useful?

The OpenAPI specification can be used by:

- Swagger UI
- ReDoc
- API client generators
- Documentation generators
- API testing tools
- Other development tools

---

## 17. Customizing Documentation URLs

FastAPI allows documentation URLs to be customized.

Example:

```python
app = FastAPI(
    docs_url="/swagger",
    redoc_url="/documentation",
    openapi_url="/api/openapi.json"
)
```

Now the documentation URLs become:

```text
/swagger
/documentation
/api/openapi.json
```

The default URLs are sufficient for our Day 8 project.

---

## 18. Day 8 Employee Management Implementation

Our backend contains:

```text
main.py
```

Application metadata:

```python
app = FastAPI(
    title="Employee Management API",
    description="REST API for managing employee records",
    version="1.0.0"
)
```

Employee router:

```python
router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)
```

Swagger UI displays all employee endpoints under the Employees section.

### Implemented Endpoints

```text
GET    /employees
GET    /employees/{employee_id}
POST   /employees
PUT    /employees/{employee_id}
DELETE /employees/{employee_id}
```

All endpoints were tested through Swagger UI.

---

## 19. Best Practices

- Provide meaningful API titles and descriptions.
- Use clear endpoint summaries.
- Group related endpoints using tags.
- Define request and response models.
- Document expected HTTP status codes.
- Keep OpenAPI documentation consistent with actual API behavior.
- Test successful and unsuccessful requests.
- Avoid exposing sensitive information in documentation examples.
- Review API documentation whenever endpoints change.

---

## 20. Summary

- OpenAPI is a standard specification for describing APIs.
- Swagger UI provides interactive API documentation and testing.
- ReDoc provides organized API documentation.
- FastAPI automatically generates OpenAPI specifications.
- Pydantic models contribute request and response schemas.
- Tags organize related endpoints.
- Swagger UI can test GET, POST, PUT, and DELETE operations.
- OpenAPI documentation improves communication between frontend and backend developers.