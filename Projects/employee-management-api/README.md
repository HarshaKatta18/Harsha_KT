# Employee Management REST API

## 1. Project Overview

The Employee Management REST API is a backend application developed using Python and FastAPI.

It provides RESTful endpoints to create, retrieve, update, and delete employee records.

The project demonstrates:

- FastAPI Fundamentals
- REST API Development
- CRUD Operations
- Pydantic Request Validation
- Response Models
- Path and Query Parameters
- HTTP Status Codes
- Exception Handling
- Swagger UI Documentation
- APIRouter
- Service Layer Architecture
- Separation of Concerns
- In-Memory Data Management

---

## 2. Technologies Used

| Technology | Purpose |
|------------|---------|
| Python | Backend programming language |
| FastAPI | REST API development framework |
| Uvicorn | ASGI server |
| Pydantic | Request and response validation |
| Swagger UI | Interactive API documentation and testing |
| OpenAPI | API specification |
| ReDoc | API documentation viewer |

---

## 3. Project Structure

```text
employee-management-api/
│
├── main.py
├── requirements.txt
├── .gitignore
├── README.md
│
├── models/
│   ├── __init__.py
│   └── employee.py
│
├── routes/
│   ├── __init__.py
│   └── employees.py
│
├── services/
│   ├── __init__.py
│   └── employee_service.py
│
└── data/
    ├── __init__.py
    └── employees.py
```

---

## 4. What Have We Achieved?

We have separated our FastAPI backend into five responsibilities.

### Backend Architecture

| Layer | File | Responsibility |
|-------|------|----------------|
| Application | `main.py` | Initialize FastAPI and register routers |
| Routing | `routes/employees.py` | Handle HTTP endpoints |
| Service | `services/employee_service.py` | Execute CRUD business logic |
| Models | `models/employee.py` | Validate requests and responses |
| Data | `data/employees.py` | Store temporary employee records |

### Responsibilities Explained

#### Application Layer

File:

`main.py`

Responsibilities:

- Create the FastAPI application.
- Configure application metadata.
- Register employee routers.
- Provide the root endpoint.

Example:

```python
from fastapi import FastAPI

from routes.employees import router as employee_router

app = FastAPI(
    title="Employee Management API",
    description="REST API for managing employee records",
    version="1.0.0"
)

app.include_router(employee_router)
```

#### Routing Layer

File:

`routes/employees.py`

Responsibilities:

- Define API endpoints.
- Handle HTTP methods.
- Accept path and query parameters.
- Validate request bodies using Pydantic models.
- Configure response models and status codes.
- Call service-layer functions.

Example:

```python
@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee_by_id(employee_id: int):

    return employee_service.get_employee_by_id(
        employee_id
    )
```

#### Service Layer

File:

`services/employee_service.py`

Responsibilities:

- Implement employee CRUD operations.
- Search employee records.
- Generate employee IDs.
- Validate duplicate emails.
- Update and delete records.
- Raise meaningful exceptions.

Example:

```python
def get_employee_by_id(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    raise HTTPException(
        status_code=404,
        detail="Employee not found"
    )
```

#### Models Layer

File:

`models/employee.py`

Responsibilities:

- Define employee data structures.
- Validate incoming requests.
- Validate outgoing responses.
- Enforce data types and field constraints.

Models implemented:

```text
EmployeeCreate
EmployeeUpdate
EmployeeResponse
```

#### Data Layer

File:

`data/employees.py`

Responsibilities:

- Maintain sample employee records.
- Provide temporary in-memory storage.
- Supply data for CRUD operations.

Example:

```python
employees = [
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

## 5. Application Architecture

```text
Swagger UI / API Client
          |
          | HTTP Request
          v
      Uvicorn Server
          |
          v
      FastAPI Application
          |
          v
      Employee Router
          |
          v
      Request Validation
          |
          v
      Employee Service
          |
          v
      In-Memory Data
          |
          v
      Response Validation
          |
          v
      JSON Response
          |
          v
      API Client
```

### Example: POST Employee Flow

```text
POST /employees
       |
       v
EmployeeCreate
       |
       | Request Validation
       v
Employee Router
       |
       v
Employee Service
       |
       | Check Duplicate Email
       | Generate Employee ID
       | Add Employee
       v
Python Employee List
       |
       v
EmployeeResponse
       |
       | Response Validation
       v
HTTP 201 Created
```

---

## 6. Installation

### Step 1: Navigate to Project

```powershell
cd employee-management-api
```

### Step 2: Create Virtual Environment

```powershell
python -m venv .venv
```

### Step 3: Activate Virtual Environment

```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 4: Install Dependencies

```powershell
python -m pip install -r requirements.txt
```

Dependencies:

```text
fastapi
uvicorn
pydantic[email]
```

---

## 7. Running the Application

Start the FastAPI server:

```powershell
python -m uvicorn main:app --reload
```

Application URL:

http://127.0.0.1:8000

Expected response:

```json
{
  "message": "Employee Management API is running"
}
```

The `--reload` option automatically restarts the application when source files change.

---

## 8. API Endpoints

| HTTP Method | Endpoint | Description | Success Status |
|-------------|----------|-------------|----------------|
| GET | `/` | API root message | 200 |
| GET | `/employees` | Retrieve all employees | 200 |
| GET | `/employees/{employee_id}` | Retrieve employee by ID | 200 |
| POST | `/employees` | Create employee | 201 |
| PUT | `/employees/{employee_id}` | Update employee | 200 |
| DELETE | `/employees/{employee_id}` | Delete employee | 204 |

---

## 9. GET All Employees

Endpoint:

```http
GET /employees
```

Returns all employee records.

Example response:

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

Success:

```text
200 OK
```

---

## 10. GET Employee by ID

Endpoint:

```http
GET /employees/1
```

Returns the employee matching the provided ID.

If the employee does not exist:

```json
{
  "detail": "Employee not found"
}
```

Status:

```text
404 Not Found
```

---

## 11. Query Parameters

Filter employees by department.

Example:

```http
GET /employees?department=Development
```

The department parameter is optional.

```python
department: str | None = None
```

If no department is provided, all employees are returned.

Filtering is case-insensitive.

If no employees match, the API returns:

```json
[]
```

with status:

```text
200 OK
```

---

## 12. POST Create Employee

Endpoint:

```http
POST /employees
```

Request body:

```json
{
  "name": "Pragya",
  "email": "pragya@example.com",
  "role": "Frontend Developer",
  "department": "Development"
}
```

Example response:

```json
{
  "id": 4,
  "name": "Pragya",
  "email": "pragya@example.com",
  "role": "Frontend Developer",
  "department": "Development"
}
```

Success:

```text
201 Created
```

### Backend Processing

1. Validate the request using EmployeeCreate.
2. Check for duplicate email addresses.
3. Generate an employee ID.
4. Convert the Pydantic model into a dictionary.
5. Add the employee to the in-memory list.
6. Validate the response using EmployeeResponse.
7. Return HTTP 201.

---

## 13. PUT Update Employee

Endpoint:

```http
PUT /employees/1
```

Request body:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Senior Developer",
  "department": "CloudOps"
}
```

The API:

- Validates the request using EmployeeUpdate.
- Finds the employee using the ID.
- Checks for duplicate email addresses.
- Updates the employee record.
- Preserves the employee ID.
- Returns the updated employee.

Success:

```text
200 OK
```

All employee fields are required because the endpoint performs a full update using PUT.

---

## 14. DELETE Employee

Endpoint:

```http
DELETE /employees/1
```

The API:

1. Validates the employee ID.
2. Searches for the employee.
3. Removes the matching record.
4. Returns HTTP 204.

Success:

```text
204 No Content
```

No response body is returned.

If the employee does not exist:

```text
404 Not Found
```

---

## 15. Pydantic Models

The application uses three Pydantic models.

### EmployeeCreate

Validates data received during employee creation.

Fields:

```text
name
email
role
department
```

### EmployeeUpdate

Validates data received during employee updates.

Fields:

```text
name
email
role
department
```

### EmployeeResponse

Validates and structures outgoing employee data.

Fields:

```text
id
name
email
role
department
```

### Validation Rules

| Field | Constraint |
|-------|------------|
| ID | Integer greater than zero |
| Name | 3–100 characters |
| Email | Valid email format |
| Role | 2–100 characters |
| Department | 2–100 characters |

---

## 16. Request and Response Validation

### Request Validation

FastAPI uses Pydantic models declared as function parameters.

Example:

```python
def create_employee(employee: EmployeeCreate):
```

EmployeeCreate validates incoming request data.

### Response Validation

FastAPI uses the response_model parameter.

Example:

```python
@router.post(
    "",
    response_model=EmployeeResponse,
    status_code=201
)
```

EmployeeResponse validates and structures outgoing data.

### model_dump()

```python
employee.model_dump(mode="json")
```

Converts a Pydantic model into a dictionary containing JSON-compatible values.

Example:

```python
new_employee = {
    "id": new_id,
    **employee.model_dump(mode="json")
}
```

The `**` operator unpacks dictionary fields.

---

## 17. Duplicate Email Validation

The API prevents duplicate employee email addresses.

### During POST

If the email already exists:

```text
409 Conflict
```

Response:

```json
{
  "detail": "Employee email already exists"
}
```

### During PUT

The API checks whether another employee already uses the submitted email.

An employee can retain their existing email.

However, an employee cannot use another employee's email address.

Email comparison is case-insensitive.

---

## 18. HTTP Status Codes

| Status Code | Meaning | Example |
|-------------|---------|---------|
| 200 | OK | Successful GET or PUT |
| 201 | Created | Employee successfully created |
| 204 | No Content | Employee successfully deleted |
| 404 | Not Found | Employee ID does not exist |
| 409 | Conflict | Duplicate employee email |
| 422 | Unprocessable Content | Request validation failure |

---

## 19. Error Handling

The application uses FastAPI HTTPException.

Example:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

Response:

```json
{
  "detail": "Employee not found"
}
```

### Validation Errors

Invalid input is rejected automatically using Pydantic.

Examples:

- Invalid email format
- Name shorter than three characters
- Missing required fields
- Invalid employee ID type

These requests typically return HTTP 422.

---

## 20. API Documentation

FastAPI automatically generates API documentation.

### Swagger UI

http://127.0.0.1:8000/docs

Used to:

- View API endpoints
- Execute requests
- Submit request bodies
- Inspect HTTP responses
- Test validation errors

### OpenAPI

http://127.0.0.1:8000/openapi.json

Contains the machine-readable API specification.

### ReDoc

http://127.0.0.1:8000/redoc

Provides organized, readable API documentation.

---

## 21. API Testing Checklist

| Test Case | Expected Status |
|-----------|-----------------|
| GET all employees | 200 |
| GET existing employee | 200 |
| GET nonexistent employee | 404 |
| GET employees by department | 200 |
| POST valid employee | 201 |
| POST duplicate email | 409 |
| POST invalid email | 422 |
| PUT valid employee | 200 |
| PUT duplicate email | 409 |
| PUT nonexistent employee | 404 |
| DELETE existing employee | 204 |
| DELETE nonexistent employee | 404 |

All CRUD endpoints were tested using Swagger UI.

---

## 22. Data Storage

The application currently uses in-memory data storage.

Employee records are maintained in:

```text
data/employees.py
```

Example:

```python
employees = [
    {
        "id": 1,
        "name": "Harsha",
        "email": "harsha@example.com",
        "role": "Software Engineer",
        "department": "Development"
    }
]
```

### Important Limitations

- POST modifies the in-memory employee list.
- PUT updates in-memory employee records.
- DELETE removes in-memory employee records.
- GET retrieves the current in-memory records.
- Restarting the backend resets the data.
- Database persistence is not implemented yet.

---

## 23. Benefits of Service Layer Architecture

### Separation of Concerns

Each layer has a clearly defined responsibility.

### Maintainability

Business logic is separated from HTTP routing.

### Reusability

Service functions can be reused by multiple endpoints.

### Scalability

New endpoints and business rules can be added without making main.py unnecessarily large.

### Database Integration

In the future, in-memory operations can be replaced with database operations while keeping the API routes largely unchanged.

---

## 24. Future Enhancements

Planned improvements:

- SQLite or PostgreSQL database integration
- SQLAlchemy ORM
- React frontend integration
- CORS configuration
- Authentication and authorization
- Automated API testing
- Pagination
- Advanced search and filtering
- Persistent employee records

### Future Full-Stack Architecture

```text
React Employee Directory
          |
          | Axios
          v
     FastAPI Backend
          |
          v
     Employee Router
          |
          v
     Employee Service
          |
          v
        Database
```

The database will become the persistent source of truth for employee records.

---

## 25. Learning Outcomes

Through this project, we learned how to:

- Build REST APIs using FastAPI.
- Run Python backend applications using Uvicorn.
- Implement GET, POST, PUT, and DELETE operations.
- Handle path and query parameters.
- Validate incoming requests using Pydantic.
- Validate and serialize outgoing responses.
- Generate employee IDs.
- Implement duplicate email validation.
- Handle errors using HTTPException.
- Return appropriate HTTP status codes.
- Test APIs using Swagger UI.
- Organize applications using APIRouter.
- Separate routing, service, model, and data responsibilities.
- Understand in-memory storage limitations.
- Prepare a backend for future database and frontend integration.

---

## Conclusion

The Employee Management REST API demonstrates a structured approach to backend development using FastAPI.

The application implements complete employee CRUD functionality, Pydantic validation, HTTP exception handling, automatic API documentation, and service-layer architecture.

It provides a foundation for future integration with the existing React Employee Directory Application and a persistent database.