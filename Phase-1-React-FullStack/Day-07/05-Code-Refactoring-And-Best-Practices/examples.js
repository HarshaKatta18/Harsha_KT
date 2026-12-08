// BEFORE REFACTORING

function EmployeeForm() {
  return (
    <>
      <button>
        Add Employee
      </button>

      <button>
        Update Employee
      </button>
    </>
  );
}

// AFTER REFACTORING

function Button({
  children,
  ...props
}) {
  return (
    <button {...props}>
      {children}
    </button>
  );
}

function EmployeeForm() {
  return (
    <>
      <Button>
        Add Employee
      </Button>

      <Button>
        Update Employee
      </Button>
    </>
  );
}

// BEFORE REFACTORING

const employees =
  employeesData.filter(
    (employee) =>
      employee.department ===
      "Development"
  );

// AFTER REFACTORING

function filterEmployees(
  employees,
  department
) {
  return employees.filter(
    (employee) =>
      employee.department ===
      department
  );
}

// REUSABLE FUNCTION

const filteredEmployees =
  filterEmployees(
    employeesData,
    "Development"
  );

console.log(
  filteredEmployees
);