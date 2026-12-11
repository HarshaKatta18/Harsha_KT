"""
Day ** - Request and Response Models

T**ics:
1. EmployeeCreate**. EmployeeUpdate
3. EmployeeRespo**e
4. Pydantic Model Inheritance
** Request Validation
6. Response V**idation
7. model_dump()
8. Dictio**ry Unpacking (**)
9. Backend ID G**eration
10. POST Request-Response**ifecycle

Run:

python -m uvicorn**xamples:app --reload --port 8001
**wagger UI:
http://127.0.0.1**001/docs
"""

from fastapi import**astAPI, HTTPException, status

fr** pydantic import BaseModel**EmailStr, Field


# -------------**-------------------
# 1. Fast**I Application
# -----------------**---------------

app = FastAPI(
 ** title="Request and Response Mode**",
**  description="Day 08 request-res**nse**xamples",
    version="1.0.0"
)

** --------------------------------**
# 2. EmployeeCreate Model
# ----**----------------------------

cla** EmployeeCreate(BaseModel):

    **me: str = Field(
        min_leng**=3,
        max_length=100
    )
**   email: EmailStr

**  role: str = Field(
        min_**ngth=2,
        max_length=100
  **)

    department: str** Field(
        min_length=2,
   **   max_length=100**   )


**---------------------------------**# 3. EmployeeUpdate Model
# -----**---------------------------

clas**EmployeeUpdate(BaseModel):

    n**e: str = Field(min_length=3)

   **mail: Email**r

    role: str

    department:**tr


# --------------------------**------
# 4. EmployeeResponse Mode**# -------------------------------**-

class EmployeeResponse(Employe**reate):

    id: int = Field(gt=0**

# -----------------------------**---
# 5. In-Memory Employee Stora**
# ------------------------------****

employees = **    {
        "id": 1,
        "n**e": "Harsha",
        "email": "h**sha@example.com",
        "role":**Software Engineer",
        "depa**ment": "Development"
    }
]


# **--------------------------------
**6. GET All Employees
# Response M**el Example
# --------------------**------------

@app.get(
    "/emp**yees",
    response_model=list[Em**oyeeResponse]
)
def get_employees**:

    return employees


# -----**---------------------------
# 7. **T Employee By ID
# --------------**------------------

@app.get(
   **/employees/{employee_id}",
    re**onse_model=EmployeeResponse
)
def**et_employee(employee_id: int):

 ** for employee in employees:

    **  if employee["id"] == employee_i**
            return employee

   **aise HTTPException(
        statu**code=404,
        detail="Employe**not found"
    )


# ------------**--------------------
# 8. POST**mployee
# Request and Response Va**dation
# ------------------------**--------

@app.post(
    "/employ**s",
    response_model=EmployeeRe**onse,
    status_code=status.HTTP**01_CREATED
)
def create_employee(**ployee: EmployeeCreate):

    # G**erate employee ID

**  new_id = max(
        (emp["id"**for emp in employees),
        de**ult=0
    ) + 1

    # Convert mo**l to dictionary
    # and unpack **s fields

    new_employee = {
  **    "id": new**d,
       ***employee.model_dump(mode="json")**   }

    # Save employee in memo**

    employees.append(new_employ**)

    # FastAPI validates this r**ponse
    # using EmployeeRespons**
    return new_employee


# ----**----------------------------
# 9.**UT Employee
# Employee**date Request Model
# ------------**------------------**

@app.put(
    "/employees/{empl**ee_id}",
    response_model=Emplo**eResponse
)
def update_employee(
**  employee_id: int,
    updated_d**a: EmployeeUpdate
):

    for ind**, employee in enumerate(employees**

        if employee["id"] ==**mployee_id:

            updated_**ployee = {
                "id": **ployee_id,
                **upda**d_data.model_dump(mode="json")
  **        }

            employees[**dex] = updated_employee

        **  return updated_employee

    ra**e HTTPException(
        status_c**e=404,
        detail="Employee n** found"
    )


# ---------------**-----------------
# 10. Response **ltering Example
# ---------------**-----------------

@app.get(
    **response-filtering",
    response**odel=EmployeeResponse
)
def respo**e_filtering():

**  return {
        "id": 10**        "name": "Ayesha**
        "email": "ayesha@example**om",
        "role": "**am Lead",
        "department": "**nagement",

        # Not defined**n EmployeeResponse
        "**ternal_notes": "Private informati**"
    }


# ---------------------**-----------
# 11. model_dump() Ex**ple
# ---------------------------**---**

@app**et("/model-dump-example")
def mod**_dump_example():

**  employee = EmployeeCreate(
    **  name="Milan",
        email="mi**n@example.com",
        role**QA Engineer",
**      department="Testing"
    )
**   employee_dictionary = employee**odel_dump(
        mode="json"
  **)

    return {
        "employee** employee_dictionary
    }


# --**------------------------------
# **. Root Endpoint
# ---------------**-----------------

@app.get("/")
**f home():

    return {
        "**ssage": "Request and Response Mod** Examples"
    }