from fastapi import FastAPI

from routes.employees import router as employee_router


app = FastAPI(
    title="Employee Management API",
    description="REST API for managing employee records",
    version="1.0.0"
)


@app.get("/")
def home():
    return {
        "message": "Employee Management API is running"
    }


app.include_router(employee_router)