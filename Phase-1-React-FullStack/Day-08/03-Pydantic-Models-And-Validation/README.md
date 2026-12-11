# Pydantic Models and Validation

## 1. What is Pydantic?

Pydantic is a Python library used for data validation and serialization.

It uses Python type annotations to define the expected structure of data.

FastAPI integrates with Pydantic to validate incoming API requests and outgoing responses.

### Example

```python
from pydantic import BaseModel

class Employee(BaseModel):
    name: str
    age: int
```

This model expects:

- `name` to be a string.
- `age` to be an integer or a value Pydantic can convert into an integer.

---

## 2. Why Do We Need Pydantic?

Consider a POST request:

```http
POST /employees
```

Request body:

```json
{
  "name": "Harsha",
  "age": "invalid"
}
```

The backend expects an integer for age.

Without validation, invalid data could enter the application.

Pydantic validates incoming data against the defined model.

If validation fails, FastAPI automatically returns an HTTP 422 response.

---

## 3. What is BaseModel?

`BaseModel` is the base class used to create Pydantic models.

Example:

```python
from pydantic import BaseModel

class Employee(BaseModel):
    name: str
    email: str
    role: str
```

Here:

```python
class Employee(BaseModel):
```

means Employee inherits Pydantic's validation and serialization functionality.

### Creating an Instance

```python
employee = Employee(
    name="Harsha",
    email="harsha@example.com",
    role="Developer"
)
```

Pydantic validates the supplied values.

---

## 4. Python Type Annotations

Type annotations describe the expected types of fields.

| Type | Meaning | Example |
|------|---------|---------|
| `str` | String | `"Harsha"` |
| `int` | Integer | `25` |
| `float` | Floating-point number | `45000.5` |
| `bool` | Boolean | `True` |
| `list[str]` | List of strings | `["Python", "React"]` |
| `str \| None` | String or None | `"HR"` or `None` |

### Example

```python
class Employee(BaseModel):
    name: str
    age: int
    salary: float
    active: bool
```

Pydantic uses these annotations during validation.

### Important

Pydantic may convert compatible values into the expected types.

For example, a numeric string may be converted into an integer.

Strict validation can be configured when automatic conversion is not desired.

---

## 5. What is Field()?

`Field()` is used to define additional validation rules and metadata for Pydantic fields.

Example:

```python
from pydantic import BaseModel, Field

class Employee(BaseModel):
    name: str = Field(min_length=3)
```

The employee name must contain at least three characters.

---

## 6. Field Constraints

### Minimum Length

```python
name: str = Field(min_length=3)
```

Valid:

```text
Harsha
Ayesha
```

Invalid:

```text
H
Ha
```

### Maximum Length

```python
name: str = Field(max_length=100)
```

The name cannot exceed 100 characters.

### Minimum and Maximum Together

```python
name: str = Field(
    min_length=3,
    max_length=100
)
```

### Numeric Constraints

```python
age: int = Field(gt=18)
```

`gt` means greater than.

The age must be greater than 18.

Other constraints:

| Constraint | Meaning |
|------------|---------|
| `gt` | Greater than |
| `ge` | Greater than or equal to |
| `lt` | Less than |
| `le` | Less than or equal to |
| `min_length` | Minimum string length |
| `max_length` | Maximum string length |
| `pattern` | Regular expression pattern |

### Example

```python
class Employee(BaseModel):
    id: int = Field(gt=0)
    name: str = Field(min_length=3)
    age: int = Field(ge=18)
```

---

## 7. Email Validation Using EmailStr

Pydantic provides `EmailStr` for validating email addresses.

Example:

```python
from pydantic import BaseModel, EmailStr

class Employee(BaseModel):
    email: EmailStr
```

Valid:

```text
harsha@example.com
ayesha@company.com
```

Invalid:

```text
harsha
example.com
invalid-email
```

### Dependency

EmailStr requires the email validation dependency.

Install it using:

```bash
python -m pip install "pydantic[email]"
```

In our project, it is already included in `requirements.txt`.

---

## 8. Required Fields

Consider:

```python
class Employee(BaseModel):
    name: str
    email: EmailStr
```

Both fields are required.

Valid request:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com"
}
```

Invalid request:

```json
{
  "name": "Harsha"
}
```

The email field is missing.

Pydantic raises a validation error.

---

## 9. Optional Fields and Default Values

Consider:

```python
class Employee(BaseModel):
    name: str
    department: str | None = None
```

Here:

```python
str | None
```

means department can be a string or None.

```python
= None
```

provides a default value.

Therefore, department can be omitted.

### Example

```python
employee = Employee(name="Harsha")
```

Result:

```python
employee.department == None
```

### Important Difference

```python
department: str | None
```

This allows None but still requires the field to be supplied.

```python
department: str | None = None
```

This allows the field to be omitted.

---

## 10. What is Automatic Request Validation?

FastAPI automatically validates request bodies when endpoint parameters use Pydantic models.

Example:

```python
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Employee(BaseModel):
    name: str
    age: int

@app.post("/employees")
def create_employee(employee: Employee):
    return employee
```

The important part is:

```python
employee: Employee
```

FastAPI interprets this as a request body model.

### Execution Flow

```text
Client Sends JSON
        |
        v
FastAPI Receives Request
        |
        v
Pydantic Validates Data
        |
        +---- Invalid ----> HTTP 422
        |
        v
Validated Employee Object
        |
        v
Endpoint Function Executes
```

If validation fails, the endpoint function does not execute.

---

## 11. HTTP 422 Validation Errors

Suppose the client sends:

```json
{
  "name": "H",
  "email": "invalid-email"
}
```

But the model requires:

```python
class Employee(BaseModel):
    name: str = Field(min_length=3)
    email: EmailStr
```

FastAPI returns:

```text
422 Unprocessable Content
```

The response contains details about the invalid fields.

A simplified example:

```json
{
  "detail": [
    {
      "loc": ["body", "name"],
      "msg": "String should have at least 3 characters"
    },
    {
      "loc": ["body", "email"],
      "msg": "value is not a valid email address"
    }
  ]
}
```

The actual response also contains additional information such as error types and input details.

---

## 12. Custom Field Validation

Sometimes built-in constraints are not sufficient.

For example, we may want employee names to contain only letters and spaces.

Pydantic supports custom validators.

### Example

```python
from pydantic import BaseModel, field_validator

class Employee(BaseModel):
    name: str

    @field_validator("name")
    @classmethod
    def validate_name(cls, value):

        if not value.replace(" ", "").isalpha():
            raise ValueError(
                "Name must contain only letters"
            )

        return value
```

### Explanation

```python
@field_validator("name")
```

Registers a validator for the name field.

```python
value
```

Contains the field value being validated.

```python
raise ValueError(...)
```

Rejects invalid input.

```python
return value
```

Returns the validated value.

This example is for learning. Our Day 8 project currently uses built-in field constraints.

---

## 13. Pydantic Model Validation Outside FastAPI

Pydantic can also be used independently of FastAPI.

Example:

```python
from pydantic import BaseModel, ValidationError

class Employee(BaseModel):
    name: str
    age: int

try:
    employee = Employee(
        name="Harsha",
        age="invalid"
    )

except ValidationError as error:
    print(error)
```

Pydantic raises `ValidationError` when the data does not satisfy the model.

FastAPI catches request validation errors and converts them into HTTP 422 responses.

---

## 14. Pydantic vs Business Validation

Pydantic validates the structure and constraints of data.

But some rules depend on existing application data.

Example:

```text
Email Format
```

Pydantic can validate this using `EmailStr`.

However:

```text
Email Already Exists
```

requires checking existing employee records.

This is business validation.

### Comparison

| Validation | Responsibility |
|------------|----------------|
| Required fields | Pydantic |
| Email format | Pydantic |
| Minimum name length | Pydantic |
| Positive employee ID | Pydantic |
| Duplicate employee email | Service layer |
| Employee ID exists | Service layer |

### Example

```python
if existing_employee["email"] == employee.email:
    raise HTTPException(
        status_code=409,
        detail="Employee email already exists"
    )
```

This is not a Pydantic field validation rule.

---

## 15. Day 8 Employee Management Models

Our project contains:

```text
models/employee.py
```

### EmployeeCreate

```python
class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    role: str = Field(min_length=2, max_length=100)
    department: str = Field(min_length=2, max_length=100)
```

Used for validating POST request bodies.

### EmployeeUpdate

```python
class EmployeeUpdate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    role: str = Field(min_length=2, max_length=100)
    department: str = Field(min_length=2, max_length=100)
```

Used for validating PUT request bodies.

All four fields are required.

### EmployeeResponse

```python
class EmployeeResponse(EmployeeCreate):
    id: int = Field(gt=0)
```

Inherits EmployeeCreate fields and adds a positive employee ID.

Used for validating and serializing outgoing employee responses.

---

## 16. Validation Flow in Our Project

```text
Swagger UI
     |
     | POST /employees
     v
Employee Router
     |
     v
EmployeeCreate
     |
     | Request Validation
     v
Employee Service
     |
     | Duplicate Email Check
     | Generate Employee ID
     | Store Employee
     v
EmployeeResponse
     |
     | Response Validation
     v
HTTP 201 Created
```

---

## 17. Best Practices

- Use Pydantic models for structured API data.
- Define meaningful field constraints.
- Use EmailStr for email validation.
- Separate request and response models.
- Use optional fields only when appropriate.
- Keep business validation in the service layer.
- Avoid exposing sensitive fields in response models.
- Use custom validators when built-in constraints are insufficient.
- Provide meaningful validation error messages.

---

## 18. Summary

- Pydantic validates Python data using type annotations.
- BaseModel is used to define data models.
- Field() adds validation constraints.
- EmailStr validates email addresses.
- Required fields must be supplied.
- Default values make fields optional to provide.
- FastAPI automatically validates Pydantic request bodies.
- Invalid request data typically produces HTTP 422.
- Custom validators support additional validation rules.
- Business validation and Pydantic validation serve different purposes.