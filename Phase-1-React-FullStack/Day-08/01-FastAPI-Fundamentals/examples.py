"""
Day 08 - FastAPI Fundamentals

Concepts:
1. FastAPI application creation
2. API endpoints
3. HTTP GET requests
4. Path parameters
5. Query parameters
6. JSON serialization
7. Synchronous endpoints
8. Asynchronous endpoints

Run from this folder:

python -m uvicorn examples:app --reload --port 8001

Swagger UI:
http://127.0.0.1:8001/docs
"""

import asyncio

from fastapi import FastAPI


# ----------------------------------
# 1. Create FastAPI Application
# ----------------------------------

app = FastAPI(
    title="FastAPI Fundamentals Examples",
    description="Day 08 FastAPI learning examples",
    version="1.0.0"
)


# ----------------------------------
# 2. Basic GET Endpoint
# ----------------------------------

@app.get("/")
def home():

    return {
        "message": "Welcome to FastAPI"
    }


# ----------------------------------
# 3. Employee Data
# ----------------------------------

employees = [
    {
        "id": 1,
        "name": "Harsha",
        "department": "Development"
    },
    {
        "id": 2,
        "name": "Ayesha",
        "department": "Management"
    },
    {
        "id": 3,
        "name": "Milan",
        "department": "Testing"
    }
]


# ----------------------------------
# 4. GET All Employees
# ----------------------------------

@app.get("/employees")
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
# 5. Path Parameter Example
# ----------------------------------

@app.get("/employees/{employee_id}")
def get_employee_by_id(employee_id: int):

    for employee in employees:

        if employee["id"] == employee_id:
            return employee

    return {
        "message": "Employee not found"
    }


# ----------------------------------
# 6. JSON Serialization Example
# ----------------------------------

@app.get("/serialization")
def serialization_example():

    employee = {
        "id": 1,
        "name": "Harsha",
        "active": True
    }

    # FastAPI converts this Python
    # dictionary into a JSON response.

    return employee


# ----------------------------------
# 7. Synchronous Endpoint
# ----------------------------------

@app.get("/sync-example")
def synchronous_example():

    return {
        "message": "Synchronous endpoint"
    }


# ----------------------------------
# 8. Asynchronous Endpoint
# ----------------------------------

@app.get("/async-example")
async def asynchronous_example():

    await asyncio.sleep(2)

    return {
        "message": "Asynchronous endpoint completed"
    }