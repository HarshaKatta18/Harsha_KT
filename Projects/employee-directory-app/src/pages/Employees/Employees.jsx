import { useMemo, useState } from "react";

import {
  useEmployeeContext,
} from "../../context/EmployeeContext";

import SearchBar from "../../components/SearchBar/SearchBar";
import EmployeeForm from "../../components/EmployeeForm/EmployeeForm";
import EmployeeList from "../../components/EmployeeList/EmployeeList";
import Loading from "../../components/Loading/Loading";
import NoData from "../../components/NoData/NoData";

function Employees({
  loading,
  error,
}) {
  const {
    employees,

    addEmployee,
    deleteEmployee,
    updateEmployee,

    editingEmployee,
    editEmployee,
  } = useEmployeeContext();

  const [searchTerm, setSearchTerm] =
    useState("");

  const filteredEmployees =
    useMemo(() => {
      return employees.filter(
        (employee) =>
          employee.name
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            )
      );
    }, [
      employees,
      searchTerm,
    ]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return (
      <h2 className="loading">
        {error}
      </h2>
    );
  }

  return (
    <>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <EmployeeForm
        addEmployee={addEmployee}
        updateEmployee={updateEmployee}
        editingEmployee={editingEmployee}
        employees={employees}
      />

      {filteredEmployees.length >
      0 ? (
        <EmployeeList
          employees={filteredEmployees}
          deleteEmployee={deleteEmployee}
          editEmployee={editEmployee}
        />
      ) : (
        <NoData />
      )}
    </>
  );
}

export default Employees;