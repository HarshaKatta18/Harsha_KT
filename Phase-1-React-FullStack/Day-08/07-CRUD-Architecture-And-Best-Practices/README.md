# CRUD Architecture and Best Practices

## 1. Introduction

CRUD represents the four fundamental operations performed on application data.

CRUD stands for:

- Create
- Read
- Update
- Delete

REST APIs commonly implement these operations using HTTP methods.

| CRUD Operation | HTTP Method |
|----------------|-------------|
| Create | POST |
| Read | GET |
| Update | PUT |
| Delete | DELETE |

Our Day 8 Employee Management API implements all four operations using FastAPI.

---

## 2. What is CRUD Architecture?

CRUD architecture describes how an application organizes data operations.

A simple application may place everything inside one file.

Example:

```text
main.py
    |
    | GET
    | POST
    | PUT
    | DELETE
    | Validation
    | Business Logic
    | Data Storage
```

This works for small examples.

However, as applications grow, maintaining one large file becomes difficult.

A better approach is to separate responsibilities.

---

## 3. Our FastAPI Project Structure

```text
employee-management-api/
│
├── main.py
├── requirements.txt
├── README.md
├── .gitignore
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

Each folder has a specific responsibility.

---

## 4. What Have We Achieved?

We separated our backend into five responsibilities.

| Layer | File | Responsibility |
|-------|------|----------------|
| Application | `main.py` | Initialize FastAPI and register routers |
| Routing | `routes/employees.py` | Handle HTTP endpoints |
| Service | `services/employee_service.py` | Execute CRUD business logic |
| Models | `models/employee.py` | Validate requests and responses |
| Data | `data/employees.py` | Store temporary employee records |

This architecture improves:

- Code readability
- Maintainability
- Reusability
- Testability
- Scalability
- Separation of concerns

---

## 5. Application Layer

File:

```text
main.py
```

Responsibilities:

- Create the FastAPI application.
- Configure application metadata.
- Register routers.
- Define application-level endpoints.

Example:

```python
from fastapi import FastAPI
from routes.employees import router as employee_router

app = FastAPI(
    title="Employee Management API",
    description="REST API for managing employee records",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Employee Management API is running"
    }

app.include_router(employee_router)
```

### What is include_router()?

```python
app.include_router(employee_router)
```

Registers the endpoints defined inside the employee router.

This allows us to keep CRUD routes outside `main.py`.

---

## 6. Routing Layer

File:

```text
routes/employees.py
```

The routing layer handles HTTP communication.

Responsibilities:

- Define API endpoints.
- Accept path parameters.
- Accept query parameters.
- Accept request bodies.
- Configure response models.
- Configure HTTP status codes.
- Call service functions.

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

The router does not need to implement employee lookup logic.

It delegates that responsibility to the service layer.

---

## 7. What is APIRouter?

`APIRouter` is a FastAPI class used to organize related endpoints.

Example:

```python
from fastapi import APIRouter

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)
```

### prefix

```python
prefix="/employees"
```

Automatically adds `/employees` to the routes.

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

### tags

```python
tags=["Employees"]
```

Groups related endpoints under Employees in Swagger UI.

---

## 8. Service Layer

File:

```text
services/employee_service.py
```

The service layer contains employee-related business logic.

Responsibilities:

- Retrieve employees.
- Search for employees by ID.
- Create employee records.
- Generate employee IDs.
- Validate duplicate emails.
- Update employee records.
- Delete employee records.
- Raise business-related exceptions.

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

### Why Use a Service Layer?

Without a service layer:

```text
Route
  |
  | HTTP Logic
  | Business Logic
  | Data Operations
```

With a service layer:

```text
Route
  |
  v
Service
  |
  v
Data
```

This keeps endpoint functions smaller and easier to maintain.

---

## 9. Models Layer

File:

```text
models/employee.py
```

Pydantic models define the expected structure of employee data.

Our project contains:

```text
EmployeeCreate
EmployeeUpdate
EmployeeResponse
```

### EmployeeCreate

Used for validating POST request bodies.

```python
class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    role: str = Field(min_length=2, max_length=100)
    department: str = Field(min_length=2, max_length=100)
```

### EmployeeUpdate

Used for validating PUT request bodies.

All employee fields are required.

### EmployeeResponse

Used for validating and serializing outgoing employee data.

```python
class EmployeeResponse(EmployeeCreate):
    id: int = Field(gt=0)
```

The response model includes the backend-generated employee ID.

---

## 10. Data Layer

File:

```text
data/employees.py
```

Contains the initial employee records.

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

This is temporary in-memory storage.

### Important

The Python list exists in server memory.

POST, PUT, and DELETE modify the list.

However, modifying the list does not modify the Python source file.

Restarting the backend process resets the data.

---

## 11. Complete Request-Response Architecture

```text
Swagger UI / React
        |
        | HTTP Request
        v
Uvicorn
        |
        v
FastAPI Application
        |
        v
Employee Router
        |
        | Request Validation
        v
Employee Service
        |
        | Business Logic
        v
In-Memory Employee Data
        |
        v
Response Validation
        |
        v
JSON Serialization
        |
        v
HTTP Response
        |
        v
Swagger UI / React
```

FastAPI coordinates routing, request validation, endpoint execution, and response serialization.

---

## 12. GET All Employees

Endpoint:

```http
GET /employees
```

The router calls:

```python
employee_service.get_all_employees()
```

The service returns employee records.

### Optional Department Filter

```http
GET /employees?department=Development
```

Service:

```python
def get_all_employees(department: str | None = None):

    if department is None:
        return employees

    return [
        employee
        for employee in employees
        if employee["department"].lower()
        == department.lower()
    ]
```

The query parameter is optional.

If no department is provided, all employees are returned.

---

## 13. GET Employee by ID

Endpoint:

```http
GET /employees/1
```

The service searches for an employee with the matching ID.

If found:

```text
200 OK
```

If not found:

```text
404 Not Found
```

Example:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

---

## 14. POST Create Employee

Endpoint:

```http
POST /employees
```

Request:

```json
{
  "name": "Pragya",
  "email": "pragya@example.com",
  "role": "Frontend Developer",
  "department": "Development"
}
```

### Processing Steps

1. Validate request using EmployeeCreate.
2. Check whether the email already exists.
3. Generate an employee ID.
4. Convert the Pydantic model into a dictionary.
5. Add the employee to the in-memory list.
6. Validate the response using EmployeeResponse.
7. Return HTTP 201 Created.

### ID Generation

```python
new_id = max(
    (employee["id"] for employee in employees),
    default=0
) + 1
```

This generates an ID based on the current maximum employee ID.

### Dictionary Conversion

```python
employee_data.model_dump(mode="json")
```

Converts a Pydantic model into a dictionary containing JSON-compatible values.

### Dictionary Unpacking

```python
new_employee = {
    "id": new_id,
    **employee_data.model_dump(mode="js**")
}
```

The `**` operator unpac** the employee fields into the new**ictionary.

### Save Employee

``**ython
employees.append(new_employ**)
```

Adds the employee to the P**hon list.

---

## 15. PUT Update**mployee

Endpoint:

```http
PUT /**ployees/1
```

### Processing Ste**

1. Validate employee ID.
2. Val**ate request body using EmployeeUp**te.
3. Find the existing employee**4. Check whether another employee**ses the submitted email.
5. Repla** the employee record.
6. Return t** updated employee.

Example:

```**thon
updated_employee = {
    "id** employee_id,
    **updated_data.**del_dump(mode="json")
}

employee**index] = updated_employee
```

##**Important

PUT performs a full up**te in our application.

All emplo**e fields are required.

---

## 1** DELETE Employee

Endpoint:

```h**p
DELETE /employees/1
```

### Pr**essing Steps

1. Validate employe**ID.
2. Find the employee.
3. Remo** the employee from the list.
4. R**urn HTTP 204 No Content.

Example**
```python
employees.pop(index)
`**

### Why 204?

HTTP 204 indicate**that the request succeeded withou**returning a response body.

If th**employee does not exist, the API **turns HTTP 404.

---

## 17. CRUD**ndpoint Summary

| Method | Endpo**t | Purpose | Success Status |
|-**-----|----------|---------|------**--------|
| GET | `/employees` | **trieve employees | 200 |
| GET | **employees/{employee_id}` | Retrie** employee by ID | 200 |
| POST | **employees` | Create employee | 20**|
| PUT | `/employees/{employee_i**` | Update employee | 200 |
| DEL**E | `/employees/{employee_id}` | **lete employee | 204 |

---

## 18**Duplicate Email Validation

The a**lication prevents duplicate emplo**e email addresses.

### During PO**

The service checks whether an e**loyee already uses the submitted **ail.

If so:

```python
raise HTT**xception(
    status_code=409,
  **detail="Employee email already ex**ts"
)
```

### During**UT

The service checks whether an**her employee**ses the submitted email.

The emp**yee being updated is excluded fro**the duplicate check.

This**llows employees**o retain their existing email add**sses.

Email comparisons**re case-insensitive.

---

## 19.**rror Handling

The service layer **ndles business**elated errors.

| Error | HTTP St**us |
|-------|-------------|
| Em**oyee not found | 404**
| Duplicate employee email | 409**
| Invalid request**ody | 422 |
| Successful creation** 201 |
| Successful**eletion | 204 |

### P**antic Validation

FastAPI automat**ally returns HTTP**22 when incoming data violates th**request model.

### Business Vali**tion

The service layer raises HT**Exception for**pplication-specific errors.

---
**# 20. Separation**f Concerns

Se**ration of concerns means dividing**n application into**omponents with distinct responsib**ities.

### Before Refactoring

`**text
main.py
    |
    | Routing
**  | Validation
    | Business Log**
    | Data Operations
```

**# After Refactoring

```text
main**y
    |
    v
**utes/em**oyees.py
    |
    v
services/emp**yee_service.py**   |
    v
data/employees.py
```
**ydantic models are maintained sep**ately in:

```text
models/employe**py
```

### Benefits

- Cleaner c**e
- Easier debugging** Better maintainability
- Improve**test**ility
- Easier future enhancement**
---

## 21. Dependency**anagement

Python dependencies ar**maintained using:

```text
requir**ents.txt
```

**r project uses**
```text
fastapi
uvicorn**ydantic[email]
```

### Install D**endencies

**`powershell
python -m pip install**r requirements.txt
```

### Why U** requirements.txt**
It allows other developers**o install the project's**equired Python packages.

For rep**ducible deployments**exact dependency versions should ** pinned and tested.

---

## 22. **rtual Environments

A virtual env**onment isolates Python dependenci** for a project.

Create:

```powe**hell
python -m**env .venv
```

Activate in PowerS**ll:

```powershell
.\.venv\Script**Activate**s**```

Install dependencies:

```po**rshell
python -**pip install -r requirements.txt
`**

### Benefits**- Dependency isolation
- Fewer ve**ion**onflicts
- Cleaner project setup
**Easier environment management

--**
** 23. What is __**it__.py?

Python packages**ommonly contain:

```text
__init_****
```

Example:

```**xt
models/
├── __init__.py
└** employee.py
```

The file identi**es**he directory as a regular**ython package.

It can also conta** package**nitialization code.

In our proje**, the `__init__.**` files are empty.

They help kee**the package structure explicit.

**-

## **. In-Memory Storage vs Database

**r current**ackend stores employee records in** Python list.

### In-Memory Stor**e

```text
FastAPI
   |
   v
Pyth** List
```

Advantages**
- Simple
- Easy to understand** No database setup
**Useful for learning

**mitations:

- Data disappears aft** server**estart.
- Not suitable for reliab** concurrent**rites.
- Not shared**utomatically across multiple work****rocesses.
- No database transacti**s or persistent constraints.

###**atabase Storage

**`text
**stAPI
   |
   v
Database
```

Exa**les:

- SQLite
- PostgreSQL
- MyS**

A database provides persistent **orage and stronger data-managemen**capabilities.

---

## 25. Future**atabase Integration

Our current **rvice uses:

```python
employees.**pend(new_employee)
```

Later, a **tabase-backed service could perfo**:

```sql
INSERT INTO employees
(**me, email, role, department)
VALU**
('Harsha', '**rsha@example.com', 'Developer', '**velopment');
```

The service lay** would communicate with the datab**e.

Our API routes could remain l**gely unchanged.

### Future Archi**cture

```text
React Frontend
   **  |
       | Axios
       v
FastA** Backend
       |
       v
Employ** Router
       |
       v
Employe**Service
       |
       v
Databas**```

The database becomes the per**stent source of truth**
**-

## 26. React Integration

Duri****ay 5, our React application consu**d JSONPlaceholder.

Example:

```**vascript
axios.get(
    "**tps://jsonplaceholder.typicode.co**users"
);
```

Later, we can conn**t React to our**astAPI backend.

Example**
```javascript
axios.get(
    "ht**://127.0.0**:8000/employees"
);
```

Fast**I receives the**equest and returns employee data.**### Important

**act**nd FastAPI usually run on differe** origins during local development**
We may need to configure**ORS using**astAPI's CORSMiddleware.

This is** future**nhancement, not part of our curre** standalone**ay 8 assignment.

---

## 27**Backend Best Practices

### Keep**outes Small

Routes should primar**y handle HTTP-related**oncerns and delegate business**perations.

### Keep Business Log** in Services

**ployee creation**updates, deletion, and duplicate **ecks belong in**he service layer.

### Use Pydant** Models

Validate incoming**nd**utgoing data using appropriate mo**ls.

### Use Meaningful Status Co**s

Return appropriate success and**rror responses.

### Handle Error**Clearly**Use HTTPException for expected AP***rrors.

### Avoid Sensitive**rror Details

Do not expose inter**l stack**races or confidential information**o clients.

### Manage Dependenci**

Use virtual environments and re**irements.txt.

### Organize Proje** Structure

Separate application,**outes, services, models, and data**
### Test API Endpoints

Use Swag**r UI and automated tests where ap**opriate.

### Avoid Production Us**of In-Memory Storage

Use a datab**e when reliable persistence and c**current access are required.

---**## 28. Day 8 Final Testing Checkl**t

| Test Case | Expected Status**
|-----------|-----------------|
**GET all employees** 200 |
| GET existing employee | **0 |
| GET nonexistent employee | **4 |
| GET employees by**epartment | 200 |
| POST valid em**oyee | 201 |
| POST duplicate ema** | 409 |
| POST invalid email | 4** |
| PUT valid employee |**00 |
| PUT duplicate email | 409 **| PUT nonexistent employee** 404 |
| DELETE existing employee** 204 |
| DELETE**onexistent employee** 404 |

The Employee Management A** was tested through Swagger**I**
---

## 29. Learning**utcomes

Through this project, we**earned how**o:

- Build REST APIs using FastA**.
- Implement**omplete CRUD operations.
- Use**PIRouter to organize endpoints.
-**eparate routing and business logi**
- Validate requests using**ydantic.
- Validate and**erialize responses.
- Generate em**oyee IDs.
- Handle**uplicate email validation.
- Retu** meaningful**TTP status codes.
- Handle API ex**ptions.
- Test APIs using Swagger**I.
- Manage dependencies using re**irements.txt.
- Use Python virtua**environments.
- Understand in-mem**y data limitations.
- Prepare a b**kend for future database integrat**n.

---

## 30. Summary

- CRUD r**resents Create, Read, Update, and**elete.
- FastAPI provides decorat**s for defining REST endpoints.
- **IRouter organizes related routes.** The service layer handles busine** logic.
- Pydantic models validat**requests and responses.
- The dat**layer stores temporary employee r**ords.
**HTTPException handles expected AP***rrors.
- requirements.txt manages**roject dependencies.
- Virtual en**ronments isolate Python packages.** Separation of concerns improves **intainability.
- Database integra**on is the next step toward**ersistent backend storage**