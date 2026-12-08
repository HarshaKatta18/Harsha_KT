// Save Data

const employee = {
  id: 1,
  name: "Harsha",
  role: "Developer",
};

localStorage.setItem(
  "employee",
  JSON.stringify(
    employee
  )
);

// Retrieve Data

const storedEmployee =
  JSON.parse(
    localStorage.getItem(
      "employee"
    )
  );

console.log(
  storedEmployee
);

// Remove Data

localStorage.removeItem(
  "employee"
);

// Store Employee List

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

localStorage.setItem(
  "employees",
  JSON.stringify(
    employees
  )
);

// Read Employee List

const storedEmployees =
  JSON.parse(
    localStorage.getItem(
      "employees"
    )
  );

console.log(
  storedEmployees
);

// Reset Data Example

const resetEmployees =
  () => {
    localStorage.removeItem(
      "employees"
    );

    window.location.reload();
  };