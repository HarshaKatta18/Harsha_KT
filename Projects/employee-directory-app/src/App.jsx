import {
  useFetch,
} from "./hooks/useFetch";
import {
  useEmployeeContext,
} from "./context/EmployeeContext";
import { useEffect, useState } from "react";
import {
  useThemeContext,
} from "./context/ThemeContext";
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
  const { theme } =
  useThemeContext();
const {
  employees,
  dispatch,

  editingEmployee,
  setEditingEmployee,
} = useEmployeeContext();
const {
  data,
  loading,
  error,
} = useFetch();



useEffect(() => {
  if (
    data &&
    data.length > 0
  ) {
    dispatch({
      type:
        "SET_EMPLOYEES",

      payload: data,
    });
  }
}, [
  data,
  dispatch,
]);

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

      dispatch({
  type: "ADD_EMPLOYEE",
  payload: newEmployee,
});
    } catch (error) {
      console.error(error);
    }
  };

  const deleteEmployee =
    async (id) => {
      try {
        await deleteEmployeeApi(id);

        dispatch({
  type:
    "DELETE_EMPLOYEE",

  payload: id,
});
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

        dispatch({
  type:
    "UPDATE_EMPLOYEE",

  payload:
    updatedEmployee,
});


        setEditingEmployee(null);
      } catch (error) {
        console.error(error);
      }
    };

  return (
    <div className={theme}>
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
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/employee/:id"
          element={
            <EmployeeDetails/>
          }
        />
      </Routes>
    </BrowserRouter>
    </div>
  );
}

export default App;