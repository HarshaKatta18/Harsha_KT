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
}) {
  const [filteredEmployees, setFilteredEmployees] =
    useState(employees);

  const [loading, setLoading] =
    useState(true);

  const [searching, setSearching] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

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

  return (
    <>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <EmployeeForm
        addEmployee={addEmployee}
        employees={employees}
      />

      {loading ? (
        <Loading />
      ) : searching ? (
        <h2 className="loading">
          Filtering Employees...
        </h2>
      ) : filteredEmployees.length > 0 ? (
        <EmployeeList
          employees={filteredEmployees}
          deleteEmployee={deleteEmployee}
        />
      ) : (
        <NoData />
      )}
    </>
  );
}

export default Employees;