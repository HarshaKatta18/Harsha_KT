from fastapi import HTTPException, status

from data.employees import employees


# GET ALL EMPLOYEES

def get_all_employees(department: str | None = None):

    if department is None:
        return employees

    return [
        employee
        for employee in employees
        if employee["department"].lower() == department.lower()
    ]


# GET EMPLOYEE BY ID

def get_employee_by_id(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found"
    )


# CREATE EMPLOYEE

def create_employee(employee_data):

    for existing_employee in employees:

        if (
            existing_employee["email"].lower()
            == str(employee_data.email).lower()
        ):
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Employee email already exists"
            )

    new_id = max(
        (employee["id"] for employee in employees),
        default=0
    ) + 1

    new_employee = {
        "id": new_id,
        **employee_data.model_dump(mode="json")
    }

    employees.append(new_employee)

    return new_employee


# UPDATE EMPLOYEE

def update_employee(employee_id: int, updated_data):

    for index, employee in enumerate(employees):

        if employee["id"] == employee_id:

            for existing_employee in employees:

                if (
                    existing_employee["id"] != employee_id
                    and existing_employee["email"].lower()
                    == str(updated_data.email).lower()
                ):
                    raise HTTPException(
                        status_code=status.HTTP_409_CONFLICT,
                        detail="Employee email already exists"
                    )

            updated_employee = {
                "id": employee_id,
                **updated_data.model_dump(mode="json")
            }

            employees[index] = updated_employee

            return updated_employee

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found"
    )


# DELETE EMPLOYEE

def delete_employee(employee_id: int):

    for index, employee in enumerate(employees):

        if employee["id"] == employee_id:

            employees.pop(index)

            return None

    raise HTTPException(
        status_code=status.HTTP_404_NOT_FOUND,
        detail="Employee not found"
    )