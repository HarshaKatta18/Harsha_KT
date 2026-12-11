"""
Day 08 - Error Handling and HTTP Status Codes

Topics:
1. HTTP Status Codes
2. HTTPException
3. 404 Not Found
4. 409 Conflict
5. 422 Validation Errors
6. Custom Exception Handlers
7. Error Response Documentation

Run:

python -m uvicorn examples:app --reload --port 8001

Swagger UI:
http://127.0.0.1:8001/docs
"""

from fastapi import (
    FastAPI,
    HTTPException,
    Request,
    status
)

from fastapi.responses import JSONResponse

from pydantic import (
    BaseModel,
    EmailStr,
    Field
)


# ----------------------------------
# 1. Create FastAPI Application
# ----------------------------------

app = FastAPI(
    title="Error Handling Examples",
    description="Day 08 HTTP status and exception examples",
    version="1.0.0"
)


# ----------------------------------
# 2. Employee Request Model
# ----------------------------------

class EmployeeCreate(BaseModel):

    name: str = Field(
        min_length=3,
        max_length=100
    )

    email: EmailStr

    role: str = Field(
        min_length=2
    )

    department: str = Field(
        min_length=2
    )


# ----------------------------------
# 3. Employee Response Model
# ----------------------------------

class EmployeeResponse(EmployeeCreate):

    id: int = Field(gt=0)


# ----------------------------------
# 4. Sample Employee Data
# ----------------------------------

employees = [
    {
        "id": 1,
        "name": "Harsha",
        "email": "harsha@example.com",
        "role": "Software Engineer",
        "department": "Development"
    },
    {
        "id": 2,
        "name": "Ayesha",
        "email": "ayesha@example.com",
        "role": "Team Lead",
        "department": "Management"
    }
]


# ----------------------------------
# 5. GET All Employees - 200
# ----------------------------------

@app.get(
    "/employees",
    response_model=list[EmployeeResponse],
    status_code=status.HTTP_200_OK
)
def get_employees():

    return employees


# ----------------------------------
# 6. GET By ID - 404 Handling
# ----------------------------------

@app.get(
    "/employees/{employee_id}",
    response_model=EmployeeResponse,
    responses={
        404: {
            "description": "Employee not found"
        }
    }
)
def get_employee_by_id(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found"
    )


# ----------------------------------
# 7. POST Employee - 201 and 409
# ----------------------------------

@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED,
    responses={
        409: {
            "description": "Duplicate employee email"
        }
    }
)
def create_employee(employee: EmployeeCreate):

    # Business validation:
    # Check for duplicate email.

    for existing_employee in employees:

        if (
            existing_employee["email"].lower()
            == str(employee.email).lower()
        ):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Employee email already exists"
            )

    # Generate employee ID.

    new_id = max(
        (emp["id"] for emp in employees),
        default=0
    ) + 1

    new_employee = {
        "id": new_id,
        **employee.model_dump(mode="json")
    }

    employees.append(new_employee)

    return new_employee


# ----------------------------------
# 8. DELETE Employee - 204 and 404
# ----------------------------------

@app.delete(
    "/employees/{employee_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_employee(employee_id: int):

    for index, employee in enumerate(employees):

        if employee["id"] == employee_id:

            employees.pop(index)

            return None

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found"
    )


# ----------------------------------
# 9. Custom Exception Class
# ----------------------------------

class EmployeeNotFoundError(Exception):

    def __init__(self, employee_id: int):

        self.employee_id = employee_id


# ----------------------------------
# 10. Custom Exception Handler
# ----------------------------------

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


# ----------------------------------
# 11. Custom Error Endpoint
# ----------------------------------

@app.get("/custom-error/{employee_id}")
def custom_error_example(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    raise EmployeeNotFoundError(employee_id)


# ----------------------------------
# 12. Root Endpoint
# ----------------------------------

@app.get("/")
def home():

    return {
        "message": "Error Handling Examples"
    }