# Error Handling and HTTP Status Codes

## 1. What is Error Handling?

Error handling is the process of detecting and responding to problems that occur while processing requests.

An API should return meaningful error messages and appropriate HTTP status codes instead of failing unexpectedly.

Example:

```http
GET /employees/999
```

If employee ID 999 does not exist, the API should return:

```json
{
  "detail": "Employee not found"
}
```

With:

```text
404 Not Found
```

---

## 2. Why is Error Handling Important?

Without error handling:

- Users receive confusing responses.
- Clients cannot identify why requests failed.
- Debugging becomes difficult.
- Applications become less reliable.

Good error handling provides:

- Meaningful messages
- Appropriate HTTP status codes
- Predictable response structures
- Better debugging
- Improved user experience

---

## 3. What are HTTP Status Codes?

HTTP status codes indicate the result of an HTTP request.

They are grouped into five categories.

| Category | Meaning |
|----------|---------|
| 1xx | Informational responses |
| 2xx | Successful requests |
| 3xx | Redirection |
| 4xx | Client-side request errors |
| 5xx | Server-side errors |

---

## 4. Common HTTP Status Codes

| Code | Name | Meaning |
|------|------|---------|
| 200 | OK | Request completed successfully |
| 201 | Created | Resource created successfully |
| 204 | No Content | Request succeeded without a response body |
| 400 | Bad Request | Request cannot be processed due to a client error |
| 401 | Unauthorized | Authentication is required or invalid |
| 403 | Forbidden | Access is denied |
| 404 | Not Found | Requested resource does not exist |
| 409 | Conflict | Request conflicts with existing resource state |
| 422 | Unprocessable Content | Request validation failed |
| 500 | Internal Server Error | Unexpected server-side failure |

---

## 5. Success Status Codes

### 200 OK

Used for successful requests.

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

### 201 Created

Used when a resource is successfully created.

Example:

```http
POST /employees
```

FastAPI:

```python
@app.post(
    "/employees",
    status_code=201
)
```

### 204 No Content

Used when a request succeeds without returning a response body.

Example:

```http
DELETE /employees/1
```

FastAPI:

```python
@app.delete(
    "/employees/{employee_id}",
    status_code=204
)
```

A 204 response must not contain a response body.

---

## 6. What is HTTPException?

`HTTPException` is a FastAPI exception used to return HTTP error responses.

Import:

```python
from fastapi import HTTPException
```

Example:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

FastAPI converts this exception into an HTTP response.

Status:

```text
404 Not Found
```

Body:

```json
{
  "detail": "Employee not found"
}
```

---

## 7. Understanding raise

In Python, `raise` is used to raise an exception.

Example:

```python
raise ValueError("Invalid value")
```

In FastAPI:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

The `raise` statement stops normal execution and transfers control to exception handling.

FastAPI handles HTTPException and generates the appropriate HTTP response.

---

## 8. Understanding HTTPException Parameters

Example:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

### status_code

Defines the HTTP status returned to the client.

```python
status_code=404
```

### detail

Contains the error information.

```python
detail="Employee not found"
```

The client receives:

```json
{
  "detail": "Employee not found"
}
```

---

## 9. Using FastAPI Status Constants

FastAPI provides readable HTTP status constants.

Import:

```python
from fastapi import status
```

Example:

```python
status.HTTP_404_NOT_FOUND
```

This is equivalent to:

```python
404
```

### Comparison

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

And:

```python
raise HTTPException(
    status_code=status.HTTP_404_NOT_FOUND,
    detail="Employee not found"
)
```

Both produce the same status code.

### Common Constants

```python
status.HTTP_200_OK

status.HTTP_201_CREATED

status.HTTP_204_NO_CONTENT

status.HTTP_400_BAD_REQUEST

status.HTTP_404_NOT_FOUND

status.HTTP_409_CONFLICT

status.HTTP_422_UNPROCESSABLE_CONTENT

status.HTTP_500_INTERNAL_SERVER_ERROR
```

---

## 10. Handling Employee Not Found

Suppose we have:

```python
employees = [
    {
        "id": 1,
        "name": "Harsha"
    }
]
```

The client requests:

```http
GET /employees/100
```

Our service searches for employee ID 100.

If no matching record exists:

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

### Execution Flow

```text
GET /employees/100
        |
        v
Employee Service
        |
        v
Search Employee List
        |
        v
Employee Not Found
        |
        v
HTTPException
        |
        v
404 Response
```

---

## 11. Handling Duplicate Emails

Suppose an employee already uses:

```text
harsha@example.com
```

Another client sends:

```http
POST /employees
```

With the same email.

Our backend should reject the request.

Example:

```python
raise HTTPException(
    status_code=409,
    detail="Employee email already exists"
)
```

Response:

```json
{
  "detail": "Employee email already exists"
}
```

Status:

```text
409 Conflict
```

### Why 409?

The email format may be valid, but the request conflicts with an existing employee record.

---

## 12. HTTP 409 vs HTTP 422

These status codes represent different problems.

### 409 Conflict

The request is structurally valid but conflicts with application state.

Example:

```text
Employee email already exists
```

### 422 Unprocessable Content

The request data fails validation.

Example:

```text
Invalid email format

Missing required field

Name too short
```

### Comparison

| Scenario | Status |
|----------|--------|
| Invalid email format | 422 |
| Missing employee name | 422 |
| Name shorter than minimum length | 422 |
| Duplicate employee email | 409 |
| Employee ID does not exist | 404 |

---

## 13. Automatic Validation Errors

FastAPI automatically validates requests using Pydantic models.

Example:

```python
from pydantic import BaseModel, EmailStr, Field

class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3)
    email: EmailStr
```

Suppose the client sends:

```json
{
  "name": "H",
  "email": "invalid"
}
```

FastAPI returns:

```text
422 Unprocessable Content
```

The endpoint function does not execute.

### Important

We do not need to manually raise HTTPException for every invalid Pydantic field.

FastAPI automatically handles request validation errors.

---

## 14. Pydantic Validation vs Business Validation

Pydantic validates the structure and constraints of incoming data.

Business validation checks application-specific rules.

### Pydantic Validation

Examples:

```text
Required Fields

Email Format

Minimum Length

Maximum Length

Numeric Constraints
```

### Business Validation

Examples:

```text
Employee Already Exists

Employee Not Found

Duplicate Email

Operation Not Allowed
```

### Example

```python
if existing_employee["email"] == employee.email:
    raise HTTPException(
        status_code=409,
        detail="Employee email already exists"
    )
```

This is business validation.

---

## 15. Python Exception Handling

Python provides:

```python
try
except
finally
```

for handling exceptions.

### Example

```python
try:
    result = 10 / 0

except ZeroDivisionError:
    print("Cannot divide by zero")

finally:
    print("Execution completed")
```

### try

Contains code that may raise an exception.

### except

Handles a matching exception.

### finally

Runs whether an exception occurs or not.

This is useful for cleanup operations.

---

## 16. HTTPException vs Unexpected Exceptions

There are two important categories.

### Expected API Errors

Examples:

- Employee not found
- Duplicate email
- Invalid business operation

Use:

```python
raise HTTPException(...)
```

### Unexpected Server Errors

Examples:

- Unexpected programming error
- Database connection failure
- Unhandled runtime exception

These should generally result in HTTP 500.

Unexpected exceptions should be logged for debugging.

Sensitive internal details should not be exposed to clients.

---

## 17. Custom Error Responses

FastAPI allows custom exception handlers.

Example:

```python
from fastapi import FastAPI, Request
from fastapi.responses import JSONResponse

app = FastAPI()

class EmployeeNotFoundError(Exception):
    def __init__(self, employee_id: int):
        self.employee_id = employee_id

@app.exception_handler(EmployeeNotFoundError)
async def employee_not_found_handler(
    request: Request,
    exc: EmployeeNotFoundError
):
    return JSONResponse(
        status_code=404,
        content={
            "error": "EMPLOYEE_NOT_FOUND",
            "message": (
                f"Employee {exc.employee_id} was not found"
            )
        }
    )
```

Now the API can return:

```json
{
  "error": "EMPLOYEE_NOT_FOUND",
  "message": "Employee 100 was not found"
}
```

This is an advanced example.

Our Day 8 project primarily uses HTTPException.

---

## 18. Documenting Error Responses

FastAPI supports documenting additional responses in endpoint decorators.

Example:

```python
@app.get(
    "/employees/{employee_id}",
    responses={
        404: {
            "description": "Employee not found"
        }
    }
)
def get_employee(employee_id: int):
    ...
```

Swagger UI displays the documented 404 response.

### Important

The `responses` parameter documents possible responses.

It does not automatically implement the corresponding error-handling logic.

---

## 19. Day 8 Employee Management Implementation

Our Employee Management API uses:

```text
services/employee_service.py
```

for business validation and error handling.

### GET by ID

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

### POST Duplicate Email

```python
raise HTTPException(
    status_code=409,
    detail="Employee email already exists"
)
```

### PUT Duplicate Email

The service checks whether another employee already uses the submitted email.

If so:

```python
raise HTTPException(
    status_code=409,
    detail="Employee email already exists"
)
```

### DELETE Employee Not Found

```python
raise HTTPException(
    status_code=404,
    detail="Employee not found"
)
```

### Pydantic Validation

FastAPI automatically returns HTTP 422 for invalid request data.

---

## 20. Error Handling Best Practices

- Use appropriate HTTP status codes.
- Return clear and meaningful error messages.
- Use HTTPException for expected API errors.
- Use Pydantic for request validation.
- Keep business validation in the service layer.
- Avoid exposing internal stack traces to clients.
- Log unexpected server errors.
- Document important error responses.
- Test both successful and unsuccessful requests.
- Avoid catching every exception and returning HTTP 200.

---

## 21. Summary

- Error handling improves API reliability.
- HTTP status codes communicate request outcomes.
- HTTPException creates meaningful HTTP error responses.
- HTTP 404 indicates missing resources.
- HTTP 409 indicates conflicts.
- HTTP 422 commonly indicates request validation failures.
- Pydantic automatically validates incoming request data.
- Business validation handles application-specific rules.
- Custom exception handlers can provide consistent error formats.
- Unexpected server errors should be logged and handled safely.