import {
  useMemo,
  useState,
} from "react";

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
  console.log(employees);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [
    selectedDepartment,
    setSelectedDepartment,
  ] = useState("All");

  const [
    sortOrder,
    setSortOrder,
  ] = useState("asc");

  const filteredEmployees =
    useMemo(() => {
      let result =
        employees.filter(
          (employee) =>
            employee.name
              .toLowerCase()
              .includes(
                searchTerm.toLowerCase()
              )
        );

      if (
        selectedDepartment !==
        "All"
      ) {
        result = result.filter(
          (employee) =>
            employee.department ===
            selectedDepartment
        );
      }

      result.sort((a, b) =>
        sortOrder === "asc"
          ? a.name.localeCompare(
              b.name
            )
          : b.name.localeCompare(
              a.name
            )
      );

      return result;
    }, [
      employees,
      searchTerm,
      selectedDepartment,
      sortOrder,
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

      <div className="controls-container">
        <select className="filter-select"
          value={
            selectedDepartment
          }
          onChange={(e) =>
            setSelectedDepartment(
              e.target.value
            )
          }
        >
          <option value="All">
            All Departments
          </option>

          <option value="Development">
            Development
          </option>

          <option value="Testing">
            Testing
          </option>

          <option value="Management">
            Management
          </option>
        </select>

        <select className="filter-select"
          value={sortOrder}
          onChange={(e) =>
            setSortOrder(
              e.target.value
            )
          }
        >
          <option value="asc">
            Name A-Z
          </option>

          <option value="desc">
            Name Z-A
          </option>
        </select>
      </div>

      <EmployeeForm
        addEmployee={addEmployee}
        updateEmployee={
          updateEmployee
        }
        editingEmployee={
          editingEmployee
        }
        employees={employees}
      />

      {filteredEmployees.length >
      0 ? (
        <EmployeeList
          employees={
            filteredEmployees
          }
          deleteEmployee={
            deleteEmployee
          }
          editEmployee={
            editEmployee
          }
        />
      ) : (
        <NoData />
      )}
    </>
  );
}

export default Employees;