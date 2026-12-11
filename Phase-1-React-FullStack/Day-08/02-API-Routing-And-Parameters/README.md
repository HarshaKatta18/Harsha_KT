# API Routing and Parameters

## 1. What is API Routing?

API routing is the process of mapping an incoming HTTP request to a specific function in the backend application.

In FastAPI, routes are defined using decorators.

Example:

```python
@app.get("/employees")
def get_employees():
    return {"message": "Employee list"}
```

When a client sends:

```http
GET /employees
```

FastAPI executes:

```python
get_employees()
```

---

## 2. What is an API Endpoint?

An API endpoint is a combination of an HTTP method and a URL path.

Examples:

```http
GET /employees
POST /employees
PUT /employees/1
DELETE /employees/1
```

Although GET and POST use the same path `/employees`, they are different endpoints because their HTTP methods differ.

---

## 3. HTTP Methods

HTTP methods describe the operation requested by the client.

| Method | Purpose | Employee Example |
|--------|---------|------------------|
| GET | Retrieve data | Get employees |
| POST | Create data | Add employee |
| PUT | Replace existing data | Update employee |
| PATCH | Partially update data | Change employee role |
| DELETE | Remove data | Delete employee |

### GET

Used to retrieve resources.

```python
@app.get("/employees")
def get_employees():
    return employees
```

Request:

```http
GET /employees
```

### POST

Used to create resources.

```python
@app.post("/employees")
def create_employee(employee: EmployeeCreate):
    return employee
```

Request:

```http
POST /employees
```

POST requests commonly contain a JSON request body.

### PUT

Used to replace an existing resource.

```python
@app.put("/employees/{employee_id}")
def update_employee(
    employee_id: int,
    employee: EmployeeUpdate
):
    return employee
```

In our Employee Management API, PUT requires all employee fields.

### PATCH

Used to update selected fields.

Example:

```http
PATCH /employees/1
```

Request body:

```json
{
  "role": "Senior Developer"
}
```

PATCH is included for understanding, but our Day 8 project implements PUT.

### DELETE

Used to delete a resource.

```python
@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int):
    return {"message": "Delete requested"}
```

Our actual project returns HTTP 204 after successful deletion.

---

## 4. What are Path Parameters?

Path parameters are dynamic values included directly in the URL path.

Example:

```http
GET /employees/5
```

Here:

```text
5
```

is the employee ID.

### FastAPI Example

```python
@app.get("/employees/{employee_id}")
def get_employee(employee_id: int):
    return {"id": employee_id}
```

FastAPI extracts the value from the URL.

Request:

```http
GET /employees/5
```

Function receives:

```python
employee_id = 5
```

### Path Parameter Validation

```python
employee_id: int
```

tells FastAPI to validate the parameter as an integer.

Valid:

```http
GET /employees/5
```

Invalid:

```http
GET /employees/abc
```

An invalid integer produces HTTP 422.

---

## 5. What are Query Parameters?

Query parameters provide additional information to an endpoint.

They appear after a question mark in the URL.

Example:

```http
GET /employees?department=Development
```

Here:

```text
department
```

is the query parameter name.

```text
Development
```

is its value.

### FastAPI Example

```python
@app.get("/employees")
def get_employees(
    department: str | None = None
):
    return {"department": department}
```

---

## 6. Understanding Optional Query Parameters

Consider:

```python
department: str | None = None
```

This has three parts.

### Parameter Name

```python
department
```

### Type Hint

```python
str | None
```

The value can be a string or None.

### Default Value

```python
= None
```

If the client does not provide the parameter, its default value is None.

### Example 1: No Department

Request:

```http
GET /employees
```

FastAPI uses:

```python
department = None
```

### Example 2: Department Provided

Request:

```http
GET /employees?department=Testing
```

FastAPI uses:

```python
department = "Testing"
```

### Important Difference

```python
department: str | None
```

Without a default value, FastAPI treats the query parameter as required.

```python
department: str | None = None
```

With a default value, the query parameter is optional.

---

## 7. Path Parameters vs Query Parameters

| Feature | Path Parameter | Query Parameter |
|---------|----------------|-----------------|
| Location | URL path | After `?` |
| Purpose | Identify a resource | Filter or configure a request |
| Example | `/employees/5` | `/employees?department=HR` |
| Required? | Yes, for a matching path | Can be required or optional |
| FastAPI Declaration | Path placeholder | Function parameter |

### Path Parameter

```http
GET /employees/5
```

Meaning:

Retrieve employee ID 5.

### Query Parameter

```http
GET /employees?department=Development
```

Meaning:

Retrieve employees belonging to Development.

---

## 8. What is a Request Body?

A request body contains data sent by the client.

It is commonly used with:

- POST
- PUT
- PATCH

Example:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Developer",
  "department": "Development"
}
```

FastAPI uses Pydantic models to parse and validate structured request bodies.

Example:

```python
@app.post("/employees")
def create_employee(employee: EmployeeCreate):
    return employee
```

Here:

```python
employee: EmployeeCreate
```

tells FastAPI to validate the incoming JSON using EmployeeCreate.

---

## 9. Path vs Query vs Request Body

Consider an employee update request:

```http
PUT /employees/5?notify=true
```

Request body:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Senior Developer",
  "department": "Development"
}
```

The request contains three types of information.

### Path Parameter

```text
employee_id = 5
```

Identifies the employee.

### Query Parameter

```text
notify = true
```

Provides an additional instruction.

### Request Body

Contains the updated employee information.

### FastAPI Example

```python
@app.put("/employees/{employee_id}")
def update_employee(
    employee_id: int,
    employee: EmployeeUpdate,
    notify: bool = False
):
    return {
        "employee_id": employee_id,
        "employee": employee,
        "notify": notify
    }
```

FastAPI identifies:

- `employee_id` from the URL path.
- `employee` from the JSON request body.
- `notify` from the query string.

---

## 10. Request and Response Handling

Every HTTP request receives an HTTP response.

### GET

Request:

```http
GET /employees/1
```

Response:

```json
{
  "id": 1,
  "name": "Harsha"
}
```

### POST

Request:

```http
POST /employees
```

Response:

```json
{
  "id": 4,
  "name": "Pragya"
}
```

### PUT

Request:

```http
PUT /employees/1
```

Response:

```json
{
  "id": 1,
  "name": "Harsha Updated"
}
```

### DELETE

Request:

```http
DELETE /employees/1
```

Response:

```text
204 No Content
```

A DELETE response can contain only a status code without a response body.

---

## 11. HTTP Status Codes

| Status | Meaning |
|--------|---------|
| 200 | Successful request |
| 201 | Resource created |
| 204 | Successful request with no response body |
| 404 | Resource not found |
| 409 | Conflict |
| 422 | Request validation failed |

Example:

```python
@app.post(
    "/employees",
    status_code=201
)
```

Returns HTTP 201 when creation succeeds.

---

## 12. What is APIRouter?

APIRouter helps organize related endpoints into separate files.

Instead of defining every endpoint inside `main.py`, we can group employee routes together.

### Example

```python
from fastapi import APIRouter

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)
```

### Understanding prefix

```python
prefix="/employees"
```

Adds `/employees` to every route.

Example:

```python
@router.get("")
```

Becomes:

```http
GET /employees
```

And:

```python
@router.get("/{employee_id}")
```

Becomes:

```http
GET /employees/{employee_id}
```

### Understanding tags

```python
tags=["Employees"]
```

Groups the endpoints under Employees in Swagger UI.

---

## 13. Registering APIRouter

Inside `main.py`:

```python
from fastapi import FastAPI

from routes.employees import router as employee_router

app = FastAPI()

app.include_router(employee_router)
```

The `include_router()` method registers all employee routes with the application.

---

## 14. Day 8 Employee Management Implementation

Our backend implements:

```text
GET    /employees
GET    /employees/{employee_id}
POST   /employees
PUT    /employees/{employee_id}
DELETE /employees/{employee_id}
```

The routing layer is located in:

```text
routes/employees.py
```

Business logic is located in:

```text
services/employee_service.py
```

### Request Flow

```text
Swagger UI
     |
     v
FastAPI Application
     |
     v
Employee Router
     |
     v
Employee Service
     |
     v
Employee Data
     |
     v
JSON Response
```

---

## 15. Best Practices

- Use meaningful endpoint names.
- Use appropriate HTTP methods.
- Use path parameters to identify resources.
- Use query parameters for filtering and optional controls.
- Use Pydantic models for structured request bodies.
- Return meaningful HTTP status codes.
- Organize related routes using APIRouter.
- Keep business logic separate from routing.
- Use response models to maintain consistent API responses.

---

## 16. Summary

- Routing maps HTTP requests to Python functions.
- GET retrieves resources.
- POST creates resources.
- PUT replaces resources.
- PATCH partially updates resources.
- DELETE removes resources.
- Path parameters identify specific resources.
- Query parameters provide filtering or configuration.
- Request bodies carry structured data.
- APIRouter helps organize endpoints.
- FastAPI automatically validates parameters using type hints.