import { useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";
import Employees from "./pages/Employees/Employees";
import EmployeeDetails from "./pages/EmployeeDetails/EmployeeDetails";

import employeesData from "./data/employees";

function App() {
  const [employees, setEmployees] =
    useState(employeesData);

  const addEmployee = (employee) => {
    setEmployees([
      ...employees,
      employee,
    ]);
  };

  const deleteEmployee = (id) => {
    setEmployees(
      employees.filter(
        (employee) =>
          employee.id !== id
      )
    );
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
              deleteEmployee={deleteEmployee}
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