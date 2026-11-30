import { useEffect, useState } from "react";

import SearchBar from "../../components/SearchBar/SearchBar";
import EmployeeForm from "../../components/EmployeeForm/EmployeeForm";
import EmployeeList from "../../components/EmployeeList/EmployeeList";
import Loading from "../../components/Loading/Loading";
import NoData from "../../components/NoData/NoData";

function Employees({
  employees,
  addEmployee,
  deleteEmployee,
  updateEmployee,
  editingEmployee,
  editEmployee,
  loading,
  error,
}) {
  const [filteredEmployees, setFilteredEmployees] =
    useState(employees);

  const [searching, setSearching] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  useEffect(() => {
    if (loading) return;

    setSearching(true);

    const randomDelay =
      Math.floor(Math.random() * 2000) + 1000;

    const timer = setTimeout(() => {
      const filtered =
        employees.filter((employee) =>
          employee.name
            .toLowerCase()
            .includes(
              searchTerm.toLowerCase()
            )
        );

      setFilteredEmployees(filtered);

      setSearching(false);
    }, randomDelay);

    return () => clearTimeout(timer);
  }, [
    searchTerm,
    employees,
    loading,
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

      {searching ? (
        <h2 className="loading">
          Filtering Employees...
        </h2>
      ) : filteredEmployees.length > 0 ? (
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