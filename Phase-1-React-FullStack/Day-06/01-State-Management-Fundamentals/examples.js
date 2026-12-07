import { useState } from "react";

// Local State Example

function Counter() {
  const [count, setCount] =
    useState(0);

  return (
    <div>
      <h2>{count}</h2>

      <button
        onClick={() =>
          setCount(count + 1)
        }
      >
        Increment
      </button>
    </div>
  );
}

// Local State Example

function SearchBar() {
  const [
    searchTerm,
    setSearchTerm,
  ] = useState("");

  return (
    <input
      value={searchTerm}
      onChange={(event) =>
        setSearchTerm(
          event.target.value
        )
      }
    />
  );
}

// Prop Drilling Example

function App() {
  const employees = [];

  return (
    <Employees
      employees={employees}
    />
  );
}

function Employees({
  employees,
}) {
  return (
    <EmployeeList
      employees={employees}
    />
  );
}

function EmployeeList({
  employees,
}) {
  return (
    <EmployeeCard
      employees={employees}
    />
  );
}