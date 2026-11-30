import {
  useState,
  useEffect,
} from "react";

function EmployeeForm({
  addEmployee,
  updateEmployee,
  editingEmployee,
  employees,
}) {
  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [role, setRole] =
    useState("");

  const [department, setDepartment] =
    useState("");

  const [error, setError] =
    useState("");

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setEmail(editingEmployee.email);
      setRole(editingEmployee.role);
      setDepartment(
        editingEmployee.department
      );
    }
  }, [editingEmployee]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (
      !name.trim() ||
      !email.trim() ||
      !role.trim() ||
      !department.trim()
    ) {
      setError(
        "All fields are required"
      );
      return;
    }

    if (editingEmployee) {
      updateEmployee({
        id: editingEmployee.id,
        name,
        email,
        role,
        department,
      });
    } else {
      const nextId =
        employees.length > 0
          ? Math.max(
              ...employees.map(
                (employee) =>
                  employee.id
              )
            ) + 1
          : 1;

      addEmployee({
        id: nextId,
        name,
        email,
        role,
        department,
      });
    }

    setName("");
    setEmail("");
    setRole("");
    setDepartment("");
    setError("");
  };

  return (
    <div className="form-container">
      <h2>
        {editingEmployee
          ? "Edit Employee"
          : "Add Employee"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(event) =>
            setName(
              event.target.value
            )
          }
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(event) =>
            setEmail(
              event.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Enter Role"
          value={role}
          onChange={(event) =>
            setRole(
              event.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(event) =>
            setDepartment(
              event.target.value
            )
          }
        />

        {error && (
          <p className="error">
            {error}
          </p>
        )}

        <button type="submit">
          {editingEmployee
            ? "Update Employee"
            : "Add Employee"}
        </button>
      </form>
    </div>
  );
}

export default EmployeeForm;