**"
Day 08 - CRUD Architecture and **st Practices

Topics:
1. FastAPI **plication
2. APIRouter
3. Pydanti**Models
4. Service Layer
5. In**emory Storage
6. CRUD Operations
** Duplicate Email Validation
8. HT**Exception**. HTTP Status Codes
10. Separatio**of Concerns

This is a standalone**earning example.

Run:

python -m**vicorn examples**pp --reload --port 8001

**agger UI:
http://127.0.0.1:8001/docs
**"

from fastapi import (
    Fast**I,
    APIR**ter,
    HTTPException,
    statu**)

from pydantic import (
    Bas**odel,
    EmailStr,
**  Field
)


# ===================**=============
# 1. APPLICATION**AYER
# ==========================**======

app = FastAPI(
    title=**RUD Architecture Examples",
    d**cription="Day**8 FastAPI CRUD architecture",
   **ersion="1.0.0"
)


# ============**====================
# 2. MODELS **YER
# ===========================**=====

class EmployeeCreate(BaseM**el):

    name: str = Field(
    **  min_length=3,
        max_lengt**100
    )

    email: EmailStr

 ** role: str = Field(
        min_l**gth=2,
        max_length=100
   **

    department: str = Field(
  **    min_length=2,
        max_len**h=100
    )


class EmployeeUpdat**EmployeeCreate):
    pass


class**mployeeResponse(EmployeeCreate**

    id: int = Field(gt=**


# ============================**====
# 3. DATA**AYER
# ==========================**======

**ployees = **    {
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


# ================**================
# 4. SERVICE LAY**
# ==============================**==

def service_get_all_employees**    department: str | None = None**:

    if department is None:
   **   return employees

    return [
        employee
        for employee in employees
        if employee["department"].lower()
        == **partment.lower()
    ]


def serv**e_get_employee_by_id(employee_id:**nt):

    for employee in employe**:

        if employee["id"] == e**loyee_id:
            return empl**ee

    raise HTTPException(
    **  status_code=status.HTTP_404_NOT**OUND,
        detail="Employee no**found"
    )


def service_create**mployee(employee_data: EmployeeCr**te):

    # Check duplicate email**
    for existing_employee in emp**yees:

        if (
            e**sting_employee["email"].lower()
 **         == str(employee_data.ema**).lower()
        ):
            **ise HTTPException(
              **status_code=status.HTTP_409_CONFL**T,
                detail="Employ** email already exists"
          **)

    # Generate employee ID.

 ** new_id = max(
        (employee["id"] for employee in employees),
 **     default=0
    ) + 1

    # C**vert model into dictionary.

    **w_employee = {
        "id": new_**,
        **employee_data.model_d**p(mode="json")
    }

    # Store**mployee.

    employees.append(ne**employee)

    return new_employe**

def service_update_employee(
  **employee_id: int,
    updated_dat** EmployeeUpdate
):

    for index**employee in enumerate(employees):**        if employee["id"] == empl**ee_id:

            # Check dupli**te email.
            # Exclude c**rent employee.

            for e**sting_employee in employees:

   **           if (
                 ** existing_employee["id"] != emplo**e_id
                    and exis**ng_employee["email"].lower()
    **              == str(updated_data**mail).lower()
                ):
**                  raise HTTPExcep**on(
                        statu**code=status.HTTP_409_CONFLICT,
  **                    detail="Emplo**e email already exists"
         **         )

            updated_e**loyee = {
                "id": e**loyee_id,
                **updat**_data.model_dump(mode="json")
   **       }

            employees[index] = updated_employee

         ** return updated_employee

    rai** HTTPException(
        status_co**=status.HTTP_404_NOT_FOUND,
     ** detail="Employee not found"
    **

def service_delete_employee(emp**yee_id: int):

    for index, emp**yee in enumerate(employees):

   **   if employee["id"] == employee_**:

            employees.pop(inde**

            return None

    ra**e HTTPException(
        status_c**e=status.HTTP_404_NOT_FOUND,
    **  detail="Employee not found"
   **


# ============================**====
# 5. ROUTING LAYER
# =======**=========================

router** APIRouter(
    prefix="/employee**,
    tags=["Employees"]
)


# GE**All Employees

@router.get(
    "**
    response_model=list[EmployeeResponse]
)
def get_employees(
    **partment: str | None = None
):

 ** return service_get_all_employees**        department
    )


# GET **ployee By ID

@router.get(
    "/**mployee_id}",
    response_model=**ployeeResponse
)
def get_employee**y_id(employee_id: int):

    retu** service_get_employee_by_id(
    **  employee_id
    )


# POST Crea** Employee

@router.post(
    "",
**  response_model=EmployeeResponse**    status_code=status.HTTP_201_C**ATED
)
def create_employee(employ**: EmployeeCreate):

    return se**ice_create_employee(
        empl**ee
    )


# PUT Update Employee
**router.put(
    "/{employee_id}",**   response_model=EmployeeRespons**)
def update_employee(
    employ**_id: int,
    updated_data: Emplo**eUpdate
):

    return service_up**te_employee(
        employee_id,**       updated_data
    )


# DEL**E Employee

@router.delete(
    "**employee_id}",
    status_code=st**us.HTTP_204_NO_CONTENT
)
def dele**_employee(employee_id: int):

   **ervice_delete_employee(
        e**loyee_id
    )

    return None

** ================================**
# 6. REGISTER ROUTER
# =========**=======================

app.incl**e_router(router)


# ============**====================
# 7. ROOT EN**OINT
# ==========================**======

@app.get("/")
def home():**    return {
        "message": "**UD Architecture Examples"
    }
`**