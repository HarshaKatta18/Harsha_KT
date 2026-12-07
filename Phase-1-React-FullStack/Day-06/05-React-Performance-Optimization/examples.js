import React, {
  useMemo,
  useCallback,
  useState,
} from "react";

// React.memo Example

const EmployeeCard =
  React.memo(
    ({ name }) => {
      return (
        <h3>{name}</h3>
      );
    }
  );

// useMemo Example

function EmployeeSearch() {
  const [searchTerm, setSearchTerm] =
    useState("");

  const employees = [
    {
      id: 1,
      name: "Harsha",
    },
    {
      id: 2,
      name: "Ayesha",
    },
  ];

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

  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(
            e.target.value
          )
        }
      />

      {filteredEmployees.map(
        (employee) => (
          <EmployeeCard
            key={employee.id}
            name={employee.name}
          />
        )
      )}
    </div>
  );
}

// useCallback Example

function Counter() {
  const [count, setCount] =
    useState(0);

  const increment =
    useCallback(() => {
      setCount(
        (prev) => prev + 1
      );
    }, []);

  return (
    <button onClick={increment}>
      Count: {count}
    </button>
  );
}