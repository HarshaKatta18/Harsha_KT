"""
Day 08 - Swagger UI, OpenAPI and ReDoc

Topics:
1. FastAPI Documentation
2. API Metadata
3. Swagger UI
4. OpenAPI Specification
5. ReDoc
6. Endpoint Tags
7. Endpoint Summaries
8. Request and Response Schemas
9. HTTP Status Documentation

Run:

python -m uvicorn examples:app --reload --port 8001

Swagger UI:
http://127.0.0.1:8001/docs

ReDoc:
http://127.0.0.1:8001/redoc

OpenAPI:
http://127.0.0.1:8001/openapi.json
"""

from fastapi import (
    FastAPI,
    APIRouter,
    HTTPException,
    status
)

from pydantic import (
    BaseModel,
    EmailStr,
    Field
)


# ----------------------------------
# 1. Create FastAPI Application
# ----------------------------------

app = FastAPI(
    title="Employee API Documentation Examples",
    description=(
        "Demonstrates Swagger UI, OpenAPI, "
        "ReDoc, and endpoint documentation."
    ),
    version="1.0.0"
)


# ----------------------------------
# 2. Employee Request Model
# ----------------------------------

class EmployeeCreate(BaseModel):

    name: str = Field(
        min_length=3,
        max_length=100,
        description="Employee full name"
    )

    email: EmailStr = Field(
        description="Employee email address"
    )

    role: str = Field(
        min_length=2,
        description="Employee job role"
    )

    department: str = Field(
        min_length=2,
        description="Employee department"
    )


# ----------------------------------
# 3. Employee Response Model
# ----------------------------------

class EmployeeResponse(EmployeeCreate):

    id: int = Field(
        gt=0,
        description="Backend-generated employee ID"
    )


# ----------------------------------
# 4. Sample Data
# ----------------------------------

employees = [
    {
        "id": 1,
        "name": "Harsha",
        "email": "harsha@example.com",
        "role": "Software Engineer",
        "department": "Development"
    }
]


# ----------------------------------
# 5. Create Employee Router
# ----------------------------------

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


# ----------------------------------
# 6. Documented GET Endpoint
# ----------------------------------

@router.get(
    "",
    response_model=list[EmployeeResponse],
    summary="Get All Employees",
    description="Retrieve all employee records.",
    response_description="List of employee records"
)
def get_employees():

    return employees


# ----------------------------------
# 7. Documented GET By ID
# ----------------------------------

@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse,
    summary="Get Employee By ID",
    description="Retrieve a specific employee.",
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
        status_code=404,
        detail="Employee not found"
    )


# ----------------------------------
# 8. Documented POST Endpoint
# ----------------------------------

@router.post(
    "",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Create Employee",
    description="Create a new employee record.",
    response_description="Created employee",
    responses={
        409: {
            "description": "Employee email already exists"
        }
    }
)
def create_employee(employee: EmployeeCreate):

    for existing_employee in employees:

        if (
            existing_employee["email"].lower()
            == str(employee.email).lower()
        ):
            raise HTTPException(
                status_code=409,
                detail="Employee email already exists"
            )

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
# 9. Root Endpoint
# ----------------------------------

@app.get(
    "/",
    tags=["General"],
    summary="API Home",
    description="Check whether the API is running."
)
def home():

    return {
        "message": "API Documentation Examples"
    }


# ----------------------------------
# 10. Register Router
# ----------------------------------

app.include_router(router)