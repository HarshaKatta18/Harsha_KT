from pydantic import BaseModel, EmailStr, Field


class EmployeeCreate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    role: str = Field(min_length=2, max_length=100)
    department: str = Field(min_length=2, max_length=100)


class EmployeeResponse(EmployeeCreate):
    id: int = Field(gt=0)


class EmployeeUpdate(BaseModel):
    name: str = Field(min_length=3, max_length=100)
    email: EmailStr
    role: str = Field(min_length=2, max_length=100)
    department: str = Field(min_length=2, max_length=99)