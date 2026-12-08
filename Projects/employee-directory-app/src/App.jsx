import {
  useEffect,
} from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import {
  useThemeContext,
} from "./context/ThemeContext";

import {
  useEmployeeContext,
} from "./context/EmployeeContext";

import {
  useFetch,
} from "./hooks/useFetch";

import Navbar from "./components/Navbar/Navbar";

import Home from "./pages/Home/Home";
import Employees from "./pages/Employees/Employees";
import EmployeeDetails from "./pages/EmployeeDetails/EmployeeDetails";

function App() {
  const { theme } =
    useThemeContext();

  const {
    employees,
    dispatch,
  } =
    useEmployeeContext();

  const {
    data,
    loading,
    error,
  } = useFetch();

  useEffect(() => {
    if (
      employees.length ===
        0 &&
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
    employees.length,
    dispatch,
  ]);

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
              <EmployeeDetails />
            }
          />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;