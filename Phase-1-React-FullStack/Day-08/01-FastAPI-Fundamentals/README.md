# FastAPI Fundamentals

## 1. What is FastAPI?

FastAPI is a modern Python web framework used to build REST APIs.

It allows developers to create backend applications that receive HTTP requests, process data, and return responses.

FastAPI uses Python type hints and integrates with Pydantic for data validation.

### Example

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "Hello FastAPI"}
```

When the client sends:

```http
GET /
```

FastAPI returns:

```json
{
  "message": "Hello FastAPI"
}
```

---

## 2. Why Use FastAPI?

FastAPI provides:

- Simple API development
- Automatic request validation
- Response serialization
- Automatic API documentation
- Asynchronous programming support
- Python type-hint integration
- OpenAPI specification generation

FastAPI is particularly useful for building REST APIs consumed by frontend applications.

---

## 3. FastAPI vs Flask vs Django

All three are Python web frameworks.

| Feature | Flask | Django | FastAPI |
|---------|-------|--------|---------|
| Framework Type | Lightweight | Full-featured | API-focused |
| REST APIs | Supported | Supported | Supported |
| Request Validation | Additional tools | Forms/serializers | Pydantic integration |
| Built-in ORM | No | Yes | No |
| Admin Dashboard | No | Yes | No |
| Automatic API Documentation | Additional tools | Additional tools | Built-in |
| Async Support | Limited | Supported | Native |

### When to Use Flask

Flask is useful for:

- Small applications
- Simple APIs
- Flexible backend development
- Projects requiring minimal framework features

### When to Use Django

Django is useful for:

- Full-featured web applications
- Applications requiring an admin dashboard
- Database-driven applications
- Projects requiring built-in authentication and ORM support

### When to Use FastAPI

FastAPI is useful for:

- REST API development
- React + Python backend applications
- Microservices
- Machine learning APIs
- Asynchronous I/O applications
- APIs requiring automatic validation and documentation

---

## 4. FastAPI Architecture

A typical FastAPI application follows a client-server architecture.

```text
React / Swagger UI
        |
        | HTTP Request
        v
    Uvicorn Server
        |
        v
 FastAPI Application
        |
        v
   API Endpoint
        |
        v
  Business Logic
        |
        v
   Data Storage
        |
        v
   JSON Response
        |
        v
      Client
```

### Components

**Client**

Sends HTTP requests.

Examples:

- React
- Swagger UI
- Hoppscotch
- Mobile applications

**Uvicorn**

Runs the FastAPI application and handles network communication.

**FastAPI**

Matches incoming requests to endpoints and coordinates validation and response handling.

**Business Logic**

Performs operations such as creating, updating, and deleting employees.

**Data Storage**

Stores application data.

Examples:

- Python lists
- SQLite
- PostgreSQL
- MySQL

---

## 5. What is ASGI?

ASGI stands for:

**Asynchronous Server Gateway Interface**

It defines how asynchronous-capable Python web servers communicate with Python web applications.

FastAPI uses ASGI.

Uvicorn is an ASGI server.

### Request Flow

```text
HTTP Client
     |
     v
Uvicorn
     |
     | ASGI Interface
     v
FastAPI
     |
     v
Python Endpoint
```

ASGI is a communication standard, not a separate server.

### ASGI vs WSGI

| WSGI | ASGI |
|------|------|
| Traditional Python web interface | Asynchronous-capable interface |
| Primarily synchronous | Supports asynchronous communication |
| Common with traditional Flask deployments | Used by FastAPI |
| HTTP-focused | Supports HTTP and WebSockets |

---

## 6. What is Uvicorn?

Uvicorn is an ASGI server used to run FastAPI applications.

Example:

```bash
python -m uvicorn main:app --reload
```

### Command Explanation

| Part | Meaning |
|------|---------|
| python | Runs Python |
| -m uvicorn | Runs the Uvicorn module |
| main | Python module containing the application |
| app | FastAPI application object |
| --reload | Restarts the development server when source files change |

### Example

File:

```text
main.py
```

Contains:

```python
app = FastAPI()
```

Therefore:

```bash
python -m uvicorn main:app --reload
```

runs that application.

The default local address is:

http://127.0.0.1:8000

---

## 7. Setting Up a FastAPI Project

### Step 1: Create Project Folder

```powershell
mkdir employee-management-api

cd employee-management-api
```

### Step 2: Create requirements.txt

```text
fastapi
uvicorn
pydantic[email]
```

### Step 3: Create Virtual Environment

```powershell
python -m venv .venv
```

### Step 4: Activate Virtual Environment

```powershell
.\.venv\Scripts\Activate.ps1
```

### Step 5: Install Dependencies

```powershell
python -m pip install -r requirements.txt
```

### Step 6: Create main.py

```python
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def home():
    return {"message": "FastAPI is running"}
```

### Step 7: Run Application

```powershell
python -m uvicorn main:app --reload
```

---

## 8. Understanding FastAPI Application Instance

```python
app = FastAPI()
```

Creates a FastAPI application object.

This object is responsible for registering routes and configuring the application.

Example:

```python
app = FastAPI(
    title="Employee Management API",
    description="REST API for employee management",
    version="1.0.0"
)
```

The title, description, and version appear in generated API documentation.

---

## 9. What is an API Endpoint?

An endpoint is a combination of an HTTP method and URL path that clients can use to interact with an API.

Example:

```python
@app.get("/employees")
def get_employees():
    return []
```

Endpoint:

```http
GET /employees
```

### Understanding the Decorator

```python
@app.get("/employees")
```

Registers the function below it as the handler for GET requests to `/employees`.

```python
def get_employees():
```

Defines the Python function that executes when the endpoint is called.

---

## 10. Request and Response Lifecycle

Suppose Swagger UI sends:

```http
GET /employees
```

The process is:

```text
1. Client sends HTTP request
          |
          v
2. Uvicorn receives request
          |
          v
3. FastAPI matches endpoint
          |
          v
4. FastAPI validates parameters
          |
          v
5. Python function executes
          |
          v
6. Function returns Python data
          |
          v
7. FastAPI serializes response
          |
          v
8. Client receives JSON
```

---

## 11. Serialization and Deserialization

### Serialization

Serialization converts application data into a format suitable for transmission.

In FastAPI, Python data is commonly converted into JSON.

Python:

```python
{
    "id": 1,
    "name": "Harsha",
    "active": True
}
```

JSON:

```json
{
  "id": 1,
  "name": "Harsha",
  "active": true
}
```

FastAPI handles JSON response serialization automatically.

### Deserialization

Deserialization converts serialized data into application data structures.

Example:

```text
JSON Request
      |
      v
FastAPI
      |
      v
Python Data
```

Pydantic can then validate the parsed request data.

---

## 12. Synchronous and Asynchronous Endpoints

FastAPI supports both synchronous and asynchronous endpoint functions.

### Synchronous Endpoint

```python
@app.get("/sync")
def sync_endpoint():
    return {"message": "Synchronous endpoint"}
```

### Asynchronous Endpoint

```python
@app.get("/async")
async def async_endpoint():
    return {"message": "Asynchronous endpoint"}
```

The `async def` syntax defines an asynchronous function.

Asynchronous programming is useful when operations spend time waiting for non-blocking I/O.

Examples:

- Async database queries
- External API requests
- Network operations

### Example

```python
import asyncio

@app.get("/wait")
async def wait_example():
    await asyncio.sleep(2)

    return {"message": "Completed"}
```

The `await` expression suspends the coroutine while waiting.

This allows the event loop to make progress on other tasks.

### Important

Asynchronous programming does not automatically make every operation faster.

Blocking operations inside asynchronous endpoints can still reduce concurrency.

---

## 13. FastAPI Automatic Documentation

FastAPI automatically generates API documentation.

### Swagger UI

http://127.0.0.1:8000/docs

Used to view and test endpoints.

### OpenAPI Specification

http://127.0.0.1:8000/openapi.json

Contains the machine-readable API description.

### ReDoc

http://127.0.0.1:8000/redoc

Provides readable API documentation.

---

## 14. Day 8 Employee Management Example

Our Employee Management API uses:

```text
main.py
```

to initialize FastAPI.

```text
routes/employees.py
```

to define employee endpoints.

```text
services/employee_service.py
```

to execute CRUD operations.

```text
models/employee.py
```

to validate requests and responses.

```text
data/employees.py
```

to store temporary employee records.

### Architecture

```text
Swagger UI
     |
     v
Uvicorn
     |
     v
FastAPI
     |
     v
Employee Router
     |
     v
Employee Service
     |
     v
In-Memory Employee Data
     |
     v
JSON Response
```

---

## 15. Best Practices

- Use virtual environments for Python projects.
- Manage dependencies using requirements.txt.
- Keep API routes organized.
- Use Pydantic for data validation.
- Separate business logic from routing.
- Use meaningful endpoint names.
- Use appropriate HTTP status codes.
- Test endpoints using Swagger UI.
- Avoid using development reload settings in production.

---

## 16. Summary

- FastAPI is a Python framework for building APIs.
- Uvicorn is an ASGI server used to run FastAPI.
- ASGI defines communication between server and application.
- FastAPI endpoints are registered using decorators.
- Python dictionaries can be serialized into JSON responses.
- FastAPI supports synchronous and asynchronous endpoints.
- Pydantic integrates with FastAPI for validation.
- Swagger UI, OpenAPI, and ReDoc provide automatic API documentation.
- Clean project architecture improves maintainability and scalability.