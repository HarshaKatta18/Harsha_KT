from fastapi import APIRouter, status

from models.employee import (
    EmployeeCreate,
    EmployeeUpdate,
    EmployeeResponse
)

from services import employee_service


router = APIRouter(
    prefix="/employees",
    tags=["Employees"]
)


# GET ALL EMPLOYEES

@router.get(
    "",
    response_model=list[EmployeeResponse]
)
def get_employees(department: str | None = None):

    return employee_service.get_all_employees(
        department
    )


# GET EMPLOYEE BY ID

@router.get(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def get_employee_by_id(employee_id: int):

    return employee_service.get_employee_by_id(
        employee_id
    )


# CREATE EMPLOYEE

@router.post(
    "",
    response_model=EmployeeResponse,
    status_code=status.HTTP_201_CREATED
)
def create_employee(employee: EmployeeCreate):

    return employee_service.create_employee(
        employee
    )


# UPDATE EMPLOYEE

@router.put(
    "/{employee_id}",
    response_model=EmployeeResponse
)
def update_employee(
    employee_id: int,
    updated_data: EmployeeUpdate
):

    return employee_service.update_employee(
        employee_id,
        updated_data
    )


# DELETE EMPLOYEE

@router.delete(
    "/{employee_id}",
    status_code=status.HTTP_204_NO_CONTENT
)
def delete_employee(employee_id: int):

    employee_service.delete_employee(
        employee_id
    )

    return None