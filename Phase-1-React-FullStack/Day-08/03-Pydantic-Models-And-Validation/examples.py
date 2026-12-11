"""
Day 08 - Pydantic Models and Validation

Topics:
1. BaseModel
2. Type Annotations
3. Field Constraints
4. EmailStr
5. Required and Optional Fields
6. Automatic Request Validation
7. Custom Field Validation
8. ValidationError
9. HTTP 422 Responses

Run:

python -m uvicorn examples:app --reload --port 8001

Swagger UI:
http://127.0.0.1:8001/docs
"""

from fastapi import FastAPI

from pydantic import (
    BaseModel,
    EmailStr,
    Field,
    ValidationError,
    field_validator
)


# ----------------------------------
# 1. Create FastAPI Application
# ----------------------------------

app = FastAPI(
    title="Pydantic Validation Examples",
    description="Day 08 Pydantic learning examples",
    version="1.0.0"
)


# ----------------------------------
# 2. Basic Pydantic Model
# ----------------------------------

class BasicEmployee(BaseModel):
    name: str
    age: int


# ----------------------------------
# 3. Field Constraints
# ----------------------------------

class EmployeeCreate(BaseModel):

    name: str = Field(
        min_length=3,
        max_length=100
    )

    email: EmailStr

    role: str = Field(
        min_length=2,
        max_length=100
    )

    department: str = Field(
        min_length=2,
        max_length=100
    )


# ----------------------------------
# 4. Response Model
# ----------------------------------

class EmployeeResponse(EmployeeCreate):

    id: int = Field(gt=0)


# ----------------------------------
# 5. Optional Fields
# ----------------------------------

class EmployeePreferences(BaseModel):

    name: str

    department: str | None = None

    active: bool = True


# ----------------------------------
# 6. Custom Field Validator
# ----------------------------------

class ValidatedEmployee(BaseModel):

    name: str = Field(min_length=3)

    email: EmailStr

    @field_validator("name")
    @classmethod
    def validate_name(cls, value):

        if not value.replace(" ", "").isalpha():

            raise ValueError(
                "Name must contain only letters"
            )

        return value


# ----------------------------------
# 7. Basic Validation Endpoint
# ----------------------------------

@app.post("/basic-validation")
def basic_validation(employee: BasicEmployee):

    return employee


# ----------------------------------
# 8. Employee Creation Endpoint
# ----------------------------------

@app.post(
    "/employees",
    response_model=EmployeeResponse,
    status_code=201
)
def create_employee(employee: EmployeeCreate):

    new_employee = {
        "id": 1,
        **employee.model_dump(mode="json")
    }

    return new_employee


# ----------------------------------
# 9. Optional Field Endpoint
# ----------------------------------

@app.post("/preferences")
def create_preferences(
    preferences: EmployeePreferences
):

    return preferences


# ----------------------------------
# 10. Custom Validation Endpoint
# ----------------------------------

@app.post("/custom-validation")
def custom_validation(
    employee: ValidatedEmployee
):

    return employee


# ----------------------------------
# 11. Manual Pydantic Validation
# ----------------------------------

def demonstrate_manual_validation():

    try:

        employee = BasicEmployee(
            name="Harsha",
            age="invalid"
        )

        print(employee)

    except ValidationError as error:

        print("Validation Failed:")

        print(error)


# ----------------------------------
# 12. Root Endpoint
# ----------------------------------

@app.get("/")
def home():

    return {
        "message": "Pydantic Validation Examples"
    }


# ----------------------------------
# 13. Run Manual Example
# ----------------------------------

if __name__ == "__main__":

    demonstrate_manual_validation()