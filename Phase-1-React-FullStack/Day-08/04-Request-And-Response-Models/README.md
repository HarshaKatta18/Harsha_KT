# Request and Response Models in FastAPI

## 1. Introduction

FastAPI uses Pydantic models to define the structure of data accepted and returned by API endpoints.

These models help ensure that API communication is consistent and validated.

There are two main concepts:

1. Request Models
2. Response Models

### Request Model

Defines and validates the data received from a client.

### Response Model

Defines, validates, and serializes the data returned to a client.

---

## 2. Why Do We Need Separate Models?

Consider our Employee Management API.

When creating an employee, the client provides:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Software Engineer",
  "department": "Development"
}
```

Notice that the request does not contain an employee ID.

The backend generates the ID.

After creating the employee, the server returns:

```json
{
  "id": 4,
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Software Engineer",
  "department": "Development"
}
```

Therefore:

- The request model does not require an ID.
- The response model includes an ID.

This is why separate request and response models are useful.

---

## 3. What is a Request Model?

A request model defines the expected structure of incoming data.

Example:

```python
from pydantic import BaseModel, EmailStr, Field

class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3)
    email: EmailStr
    role: str
    department: str
```

This model expects four fields:

- name
- email
- role
- department

### Using a Request Model

```python
@app.post("/employees")
def create_employee(employee: EmployeeCreate):
    return employee
```

The important part is:

```python
employee: EmployeeCreate
```

FastAPI interprets this Pydantic model parameter as the request body.

It validates incoming JSON before executing the endpoint function.

---

## 4. How Request Validation Works

Suppose a client sends:

```http
POST /employees
```

With:

```json
{
  "name": "Harsha",
  "email": "harsha@example.com",
  "role": "Developer",
  "department": "Development"
}
```

FastAPI:

1. Receives the JSON request.
2. Parses the request body.
3. Validates it using EmployeeCreate.
4. Creates a Pydantic model instance.
5. Passes the validated object to the endpoint function.

### Request Flow

```text
Client
   |
   | JSON Request
   v
FastAPI
   |
   v
EmployeeCreate
   |
   | Validation
   v
create_employee()
```

If validation fails, FastAPI returns HTTP 422.

The endpoint function does not execute.

---

## 5. What is a Response Model?

A response model defines the expected structure of outgoing API data.

Example:

```python
class EmployeeResponse(EmployeeCreate):
    id: int = Field(gt=0)
```

This model contains:

```text
id
name
email
role
department
```

### Using a Response Model

```python
@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=201
)
def create_employee(employee: EmployeeCreate):
    ...
```

The important part is:

```python
response_model=EmployeeResponse
```

FastAPI validates and serializes the data returned by the endpoint using EmployeeResponse.

---

## 6. Request Model vs Response Model

| Feature | Request Model | Response Model |
|---------|---------------|----------------|
| Purpose | Validate incoming data | Validate outgoing data |
| Example | EmployeeCreate | EmployeeResponse |
| Location | Function parameter | Decorator configuration |
| Data Direction | Client to server | Server to client |
| Validation | Before endpoint execution | After endpoint execution |
| Invalid Data | Usually HTTP 422 | Typically HTTP 500 |

### Example

```python
@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=201
)
def create_employee(employee: EmployeeCreate):
    ...
```

Here:

```python
employee: EmployeeCreate
```

means request validation.

```python
response_model=EmployeeResponse
```

means response validation and serialization.

---

## 7. Understanding Pydantic Model Inheritance

Consider:

```python
class EmployeeCreate(BaseModel):
    name: str
    email: EmailStr
    role: str
    department: str
```

Now:

```python
class EmployeeResponse(EmployeeCreate):
    id: int = Field(gt=0)
```

EmployeeResponse inherits all fields from EmployeeCreate.

Therefore, it is equivalent to:

```python
class EmployeeResponse(BaseModel):
    name: str
    email: EmailStr
    role: str
    department: str
    id: int = Field(gt=0)
```

### Why Use Inheritance?

- Avoid repeated field declarations.
- Reuse validation rules.
- Improve maintainability.
- Keep related models consistent.

### Understanding Field(gt=0)

```python
id: int = Field(gt=0)
```

Means the ID must be an integer greater than zero.

Valid:

```text
1
10
100
```

Invalid:

```text
0
-5
```

Important:

Field(gt=0) validates the ID.

It does not generate the ID.

---

## 8. What is model_dump()?

`model_dump()` is a Pydantic method used to convert a model instance into a Python dictionary.

Example:

```python
employee = EmployeeCreate(
    name="Harsha",
    email="harsha@example.com",
    role="Developer",
    department="Development"
)
```

The variable `employee` contains a Pydantic model instance.

Calling:

```python
employee.model_dump()
```

returns a dictionary containing the employee fields.

Example:

```python
{
    "name": "Harsha",
    "email": "harsha@example.com",
    "role": "Developer",
    "department": "Development"
}
```

### Important

`model_dump()` does not:

- Generate employee IDs.
- Save data.
- Execute API requests.
- Return HTTP responses.

It only converts the model into a dictionary.

---

## 9. model_dump() vs model_dump(mode="json")

Pydantic supports different serialization modes.

### Python Mode

```python
employee.model_dump()
```

Produces a Python dictionary.

Some values may remain as Python-specific objects.

### JSON Mode

```python
employee.model_dump(mode="json")
```

Produces a dictionary containing JSON-compatible values.

For example, Python date objects can be converted into strings.

Our Employee Management API uses:

```python
employee.model_dump(mode="json")
```

to prepare employee data for storage in our in-memory dictionary list.

---

## 10. What Does ** Mean in Python?

The `**` operator can unpack dictionary key-value pairs.

Example:

```python
employee = {
    "name": "Harsha",
    "role": "Developer"
}

new_employee = {
    "id": 1,
    **employee
**```

Result:

```python
**    "id": 1,
    "name": "Harsha"****  "role": "Developer"
}
```

### **mparison With JavaScript

JavaScr**t:

```javascript
const newEmploy** = {
    id: 1,
    ...employee
}**```

Python:

```python
new_emplo**e = {
    "id": 1,
    **employee**
```

Both allow fields**rom an existing object or diction**y to be included**n a new one.

---

## 11. Combini****odel_dump() and **

Our FastAPI P**T endpoint uses:

```python
new_e**loyee = {
    "id": new_id****  **employee.model_dump(mode="jso**)
}
```

Let's**reak it down.

### Step 1

**`python
employee.model_dump(mode=**son")
```

Con**rts the validated Pydantic model **to a dictionary.

### Step 2

```**thon
**employee.model_dump(mode="**on")
```

Unpacks the dictionary'***ields.

### Step 3

```python**
    "id": new_id,
    **employee**odel_dump(mode="**on")
}
```

Combines the backend-**nerated ID with**he submitted employee data**
### Example Result

```python
{
**  "id": 4,
**  "name": "Harsha",
    "email": **arsha@example.com",
    "role": "**veloper",
    "department": "**velopment"
**```

---

## 12. How Does the Bac**nd Generate IDs**
Pydantic does not generate emplo**e IDs automatically.

Our backend**ervice contains the ID-generation**ogic.

Example:

```python
new_id** max(
    (employee["id"] for emp**yee in employees),
    default=0
**+ 1
```

Suppose existing IDs are**
```text
1
2
3
```

Then:

```pyt**n
max(...) = 3
```

Therefore:

`**python
new_id = 4
```

The backen**adds this ID to the employee data**
### Important Limitation

This a**roach is suitable for our simple **-memory training application.

It**s not safe for concurrent employe**creation because multiple request**could generate the same ID.

In a**atabase-backed application, uniqu**ID generation is normally handled**sing database constraints and gen**ated keys.

---

## 13. Complete **ST Endpoint Example

```python
fr** fastapi import FastAPI
from pyda**ic import BaseModel, EmailStr, Fi**d

app = Fast**I()

employees = []

class Employ**Create(BaseModel):
    name: str **Field(min_length=3)
    email**EmailStr
    role: str
    depart**nt: str

class EmployeeResponse(E**loyeeCreate):
    id: int = Field**t=0)

@app.post(
    "/employees"**    response_model=EmployeeRespon**,
    status_code=201
)
def creat**employee(employee:**mployeeCreate):

    new_id = max**        (emp["id"] for**mp in employees),
        default**
    ) + 1

    new_employee = {
**      "id": new_id,
        **emp**yee.model_dump(mode="json")
    }**    employees.append(new_employee**
    return new_employee**``

---

## 14. Complete POST**equest-Response Lifecycle

Supp**e Swagger UI**ends:

```http
POST /employees
``**
Request**ody:

```json
{
  "name** "Harsha",
  "email": "harsha@exa**le.com",
 **role": "Developer",
  "**partment": "Development"
}
```

**# Step 1: Request Validation

Fas**PI validates the**SON**sing:

```python
EmployeeCreate
`**

### Step 2: Function Execution
**he validated EmployeeCreate objec**is passed into:

**`python
create_employee()
```

##**Step 3: ID Generation

The backen**generates an employee ID.

### St** 4: Dictionary Conversion

```pyt**n
employee.model_dump(mode="json"**```

Converts the model into a di**ionary.

### Step 5: Employee Cre**ion

```python
**ployees.append(new_employee)
```
**dds the employee to the in-memory**ist.

### Step 6: Response**alidation

FastAPI validates the **turned employee using:

```python**mployeeResponse
``**
### Step 7: JSON Response

FastA** returns**
```http
201 Created
```

With:

**`json
{
 **id": 1,
  "name": "Harsha**
  "email": "harsha@example.com",** "role": "Developer",
  "departme**": "Development"
}
```

###**xecution**low

```text
Swagger UI /**eact
        |
        | POST /em**oyees
        v
Fast**I
        |
        v
EmployeeCre**e
        |
        | Request Val**ation
        v
Endpoint Function**       |
        v**enerate Employee**D
        |
        v
model_dump(**        |
        v
Employee**ictionary
**      |
        v
Store Employee
**      |
       **
EmployeeResponse
        |
     ** | Response Validation
        v
**ON Serialization
        |
      **v
HTTP 201 Created
```

---

## 1** Does Every HTTP Method Return a **sponse?

Yes.

Every HTTP request**eceives an HTTP response,**ncluding GET, POST, PUT, and DELE****
However, not every response cont**ns a body.

| Method | Request Va**dation | Response Validation**
|--------|-------------------|--**-----------------|
| GET | Path/q**ry parameters | EmployeeResponse **| POST | EmployeeCreate | Employe**esponse |
| PUT | EmployeeUpdate **EmployeeResponse |
| DELETE | Pat**parameter | No body for HTTP 204 **
### GET

Retrieves employee data**
### POST

Creates an employee**nd can**eturn the created record.

### PU**
Updates an employee and can retu** the updated record.

### DELETE
**eletes an employee and can return**TTP 204 without a response body.
**--

** 16. What**appens if Response Validation Fai**?

Suppose Employee**sponse requires:

```python
id: i** =**ield(gt=0)
```

But the backend**eturns:

```python
{
    "id": -5**    "name": "Harsha",
    "email"**"harsha@example.com",
    "role":**Developer",
    "department** "Development**}
```

The response violates the **del because**
```text
id = -5
```

is not grea**r than zero.

FastAPI raises a re**onse validation error**
This is treated as a server-side**roblem and**ormally results**n HTTP 500.

### Important Differ**ce

Invalid**equest:

**`text
422 Unprocessable Content
`**

Invalid server response:

```te**
500 Internal Server Error
```

**-

## 17**Response Filtering

Response**odels can also remove fields**hat are not defined in the model**
Suppose the backend returns:

``**ython
**    "id": 1,
    "name": "Harsha"****  "email": "harsha@example.com",
**  "role": "Developer",
    "depar**ent": "Development",
    "interna**notes": "Private information"
}
`**

But EmployeeResponse does not d**ine `internal_notes`.

FastAPI**ormally excludes**his extra field from the serializ** response.

This helps maintain c**sistent API contracts**nd avoid accidentally exposing ad**tional fields.

---

## 18. Day 8**mployee Management Implementation**Our project uses:

```text
models**mployee.py
```

Models:

```text
**ployeeCreate
EmployeeUpdate
Emplo**eResponse
```

The routing layer **es:

```python
@router.post(
    **,
    response_model=EmployeeResp**se,
    status_code=201
)
def cre**e_employee(employee: EmployeeCrea**):
    return employee_service.cr**te_employee(employee)
```

**e service layer:

```python
def c**ate_employee(employee_data):

   **ew_id = max(
        (emp["id"] f** emp in employees),
        defau**=0**   )** 1

    new_employee = {
        **d": new_id,
        **employee_da**.model_dump(mode="json")
    }

 ** employees.append(new**mployee)

    return new_employee**``

The router handles HTTP commu**cation.

The service handles empl**ee creation.

The**odels handle**alidation and serialization.

---**## 19. Best Practices**- Use separate request and respon** models**- Do not require clients to gener**e employee**Ds.
- Validate incoming data usin**Pydantic.
- Validate outgoing dat**using response_model.
- Use model**ump() when dictionary conversion ** needed.
- Use JSON-compatible se**alization**hen appropriate**- Keep ID generation and**RUD logic in the**ervice layer.
- Avoid returning u**ecessary or sensitive**ields.
- Use database-generated I** in database-backed applications.**---

## 20. Summary

- Request mo**ls validate incoming data.
**Response models validate and**erialize outgoing data.
- Functio**parameters define**equest models.
- The response_mod** decorator argument**efines response models.
- Pydanti**inheritance**llows field reuse.
- model_dump()**onverts a**ydantic model into a dictionary.
***he ** operator unpacks dictionary**ields.
**Backend logic**enerates employee IDs.
- POST and**UT can return validated employee **jects**- Response validation**elps maintain consistent API cont**cts.