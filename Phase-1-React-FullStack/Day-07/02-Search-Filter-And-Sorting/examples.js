const employees = [
  {
    id: 1,
    name: "Harsha",
    department:
      "Development",
  },
  {
    id: 2,
    name: "Ayesha",
    department:
      "Testing",
  },
  {
    id: 3,
    name: "Sourav",
    department:
      "Development",
  },
];

// Search Example

const searchTerm = "har";

const searchedEmployees =
  employees.filter(
    (employee) =>
      employee.name
        .toLowerCase()
        .includes(
          searchTerm.toLowerCase()
        )
  );

console.log(
  searchedEmployees
);

// Filter Example

const filteredEmployees =
  employees.filter(
    (employee) =>
      employee.department ===
      "Development"
  );

console.log(
  filteredEmployees
);

// Sort Example

const sortedEmployees =
  [...employees].sort(
    (a, b) =>
      a.name.localeCompare(
        b.name
      )
  );

console.log(
  sortedEmployees
);

// Combined Example

const selectedDepartment =
  "Development";

const sortOrder = "asc";

const result = employees
  .filter(
    (employee) =>
      employee.name
        .toLowerCase()
        .includes("a")
  )
  .filter(
    (employee) =>
      employee.department ===
      selectedDepartment
  )
  .sort((a, b) =>
    sortOrder === "asc"
      ? a.name.localeCompare(
          b.name
        )
      : b.name.localeCompare(
          a.name
        )
  );

console.log(result);
