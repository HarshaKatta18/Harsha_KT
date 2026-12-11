"""
Day 08 - API Routing and Parameters

Topics:
1. GET
2. POST
3. PUT
4. DELETE
5. Path Parameters
6. Query Parameters
7. Request Bodies
8. Response Handling
9. APIRouter

Run:

python -m uvicorn examples:app --reload --port 8001

Swagger UI:
http://127.0.0.1:8001/docs
"""

from fastapi import (
    FastAPI,
    APIRouter,
    HTTPException,
    status
)

from pydantic import BaseModel, EmailStr, Field


# ----------------------------------
# 1. Create FastAPI Application
# ----------------------------------

app = FastAPI(
    title="API Routing Examples",
    description="Day 08 routing and parameters",
    version="1.0.0"
)


# ----------------------------------
# 2. Employee Request Model
# ----------------------------------

class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3)
    email: EmailStr
    role: str
    department: str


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
# 5. Create Employee Router
# ----------------------------------

router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


# ----------------------------------
# 6. GET All Employees
# Query Parameter Example
# ----------------------------------

@router.get(
    "",
    response_model=list[EmployeeResponse]
)
def get_employees(
    department: str | None = None
):

    if department is None:
        return employees

    return [
        employee
        for employee in employees
        if employee["department"].lower()
        == department.lower()
    ]


# ----------------------------------
# 7. GET Employee By ID
# Path Parameter Example
# ----------------------------------

@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    raise HTTPException(
        status_code=404,
        detail="Employee not found"
    )


# ----------------------------------
# 8. POST Create Employee
# Request Body Example
# ----------------------------------

@router.post(
    "",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED
)
def create_employee(employee: EmployeeCreate):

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
# 9. PUT Update Employee
# ----------------------------------

@router.put(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def update_employee(
    employee_id: int,
    updated_data: EmployeeCreate
):

    for index, employee in enumerate(employees):

        if employee["id"] == employee_id:

            updated_employee = {
                "id": employee_id,
                **updated_data.model_dump(mode="json")
            }

            employees[index] = updated_employee

            return updated_employee

    raise HTTPException(
        status_code=404,
        detail="Employee not found"
    )


# ----------------------------------
# 10. DELETE Employee
# ----------------------------------

@router.delete(
    "/{employee_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_employee(employee_id: int):

    for index, employee in enumerate(employees):

        if employee["id"] == employee_id:

            employees.pop(index)

            return None

    raise HTTPException(
        status_code=404,
        detail="Employee not found"
    )


# ----------------------------------
# 11. Register Router
# ----------------------------------

app.include_router(router)


# ----------------------------------
# 12. Root Endpoint
# ----------------------------------

@app.get("/")
def home():

    return {
        "message": "API Routing Examples"
    }