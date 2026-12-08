import {
  createContext,
  useContext,
  useReducer,
  useState,
  useCallback,
  useEffect,
} from "react";

import {
  employeeReducer,
} from "../reducers/employeeReducer";

import {
  createEmployee,
  deleteEmployeeApi,
  updateEmployeeApi,
} from "../services/employeeService";

export const EmployeeContext =
  createContext();

export const EmployeeProvider = ({
  children,
}) => {
  const [employees, dispatch] =
    useReducer(
      employeeReducer,
      JSON.parse(
        localStorage.getItem(
          "employees"
        )
      ) || []
    );

  const [
    editingEmployee,
    setEditingEmployee,
  ] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "employees",
      JSON.stringify(
        employees
      )
    );
  }, [employees]);

  const addEmployee =
    useCallback(
      async (employee) => {
        try {
          const response =
            await createEmployee(
              employee
            );

          const newEmployee = {
            ...response.data,

            id:
              employees.length >
              0
                ? Math.max(
                    ...employees.map(
                      (
                        employee
                      ) =>
                        employee.id
                    )
                  ) + 1
                : 1,
          };

          dispatch({
            type:
              "ADD_EMPLOYEE",
            payload:
              newEmployee,
          });
        } catch (error) {
          console.error(error);
        }
      },
      [employees]
    );

  const deleteEmployee =
    useCallback(
      async (id) => {
        try {
          await deleteEmployeeApi(
            id
          );

          dispatch({
            type:
              "DELETE_EMPLOYEE",
            payload: id,
          });
        } catch (error) {
          console.error(error);
        }
      },
      []
    );

  const editEmployee =
    useCallback(
      (id) => {
        const employee =
          employees.find(
            (employee) =>
              employee.id === id
          );

        setEditingEmployee(
          employee
        );
      },
      [employees]
    );

  const updateEmployee =
    useCallback(
      async (
        updatedEmployee
      ) => {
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

          setEditingEmployee(
            null
          );
        } catch (error) {
          console.error(error);
        }
      },
      []
    );

  return (
    <EmployeeContext.Provider
      value={{
        employees,
        dispatch,
        editingEmployee,
        setEditingEmployee,
        addEmployee,
        deleteEmployee,
        editEmployee,
        updateEmployee,
      }}
    >
      {children}
    </EmployeeContext.Provider>
  );
};

export const useEmployeeContext =
  () => {
    return useContext(
      EmployeeContext
    );
  };
