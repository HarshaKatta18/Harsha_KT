import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";
import Employees from "./pages/Employees/Employees";
import EmployeeDetails from "./pages/EmployeeDetails/EmployeeDetails";

import {
  getEmployees,
  createEmployee,
  deleteEmployeeApi,
  updateEmployeeApi,
} from "./services/employeeService";

function App() {
  const [employees, setEmployees] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  const [
    editingEmployee,
    setEditingEmployee,
  ] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      setLoading(true);

      const response =
        await getEmployees();

      const transformedData =
        response.data.map(
          (employee) => ({
            id: employee.id,
            name: employee.name,
            email: employee.email,
            role: "Software Engineer",
            department: "Development",
          })
        );

      setEmployees(
        transformedData
      );

      setError("");
    } catch (error) {
      console.error(error);

      setError(
        "Failed to load employees"
      );
    } finally {
      setLoading(false);
    }
  };

  const addEmployee = async (
    employee
  ) => {
    try {
      const response =
        await createEmployee(
          employee
        );

      const newEmployee = {
        ...response.data,
        id:
          employees.length > 0
            ? Math.max(
                ...employees.map(
                  (employee) =>
                    employee.id
                )
              ) + 1
            : 1,
      };

      setEmployees([
        ...employees,
        newEmployee,
      ]);
    } catch (error) {
      console.error(error);
    }
  };

  const deleteEmployee =
    async (id) => {
      try {
        await deleteEmployeeApi(id);

        setEmployees(
          employees.filter(
            (employee) =>
              employee.id !== id
          )
        );
      } catch (error) {
        console.error(error);
      }
    };

  const editEmployee = (id) => {
    const employee =
      employees.find(
        (employee) =>
          employee.id === id
      );

    setEditingEmployee(
      employee
    );
  };

  const updateEmployee =
    async (updatedEmployee) => {
      try {
        await updateEmployeeApi(
          updatedEmployee.id,
          updatedEmployee
        );

        setEmployees(
          employees.map(
            (employee) =>
              employee.id ===
              updatedEmployee.id
                ? updatedEmployee
                : employee
          )
        );

        setEditingEmployee(null);
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/employees"
          element={
            <Employees
              employees={employees}
              addEmployee={addEmployee}
              deleteEmployee={
                deleteEmployee
              }
              editEmployee={
                editEmployee
              }
              updateEmployee={
                updateEmployee
              }
              editingEmployee={
                editingEmployee
              }
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/employee/:id"
          element={
            <EmployeeDetails
              employees={employees}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;