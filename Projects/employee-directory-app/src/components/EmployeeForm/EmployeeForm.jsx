import Button from
"../common/Button/Button";
import Input from
"../common/Input/Input";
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

  const [
    department,
    setDepartment,
  ] = useState("");

  const [errors, setErrors] =
    useState({});

  useEffect(() => {
    if (editingEmployee) {
      setName(
        editingEmployee.name
      );

      setEmail(
        editingEmployee.email
      );

      setRole(
        editingEmployee.role
      );

      setDepartment(
        editingEmployee.department
      );
    }
  }, [editingEmployee]);

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name =
        "Name is required";
    } else if (
      name.trim().length < 3
    ) {
      newErrors.name =
        "Name must contain at least 3 characters";
    } else if (
      !/^[A-Za-z ]+$/.test(
        name
      )
    ) {
      newErrors.name =
        "Name should contain only letters";
    }

    if (!email.trim()) {
      newErrors.email =
        "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )
    ) {
      newErrors.email =
        "Invalid email format";
    }

    if (!role.trim()) {
      newErrors.role =
        "Role is required";
    }

    if (!department.trim()) {
      newErrors.department =
        "Department is required";
    }

    setErrors(newErrors);

    return (
      Object.keys(
        newErrors
      ).length === 0
    );
  };

  const handleSubmit = (
    event
  ) => {
    event.preventDefault();

    if (
      !validateForm()
    ) {
      return;
    }

    if (
      editingEmployee
    ) {
      updateEmployee({
        id:
          editingEmployee.id,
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
                (
                  employee
                ) =>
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

    setErrors({});
  };

  return (
    <div className="form-container">
      <h2>
        {editingEmployee
          ? "Edit Employee"
          : "Add Employee"}
      </h2>

      <form
        onSubmit={
          handleSubmit
        }
      >
        <Input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(
            event
          ) =>
            setName(
              event.target
                .value
            )
          }
        />

        {errors.name && (
          <p className="error">
            {errors.name}
          </p>
        )}

        <Input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(
            event
          ) =>
            setEmail(
              event.target
                .value
            )
          }
        />

        {errors.email && (
          <p className="error">
            {errors.email}
          </p>
        )}

        <Input
          type="text"
          placeholder="Enter Role"
          value={role}
          onChange={(
            event
          ) =>
            setRole(
              event.target
                .value
            )
          }
        />

        {errors.role && (
          <p className="error">
            {errors.role}
          </p>
        )}

        <select
  value={department}
  onChange={(event) =>
    setDepartment(
      event.target.value
    )
  }
>
  <option value="">
    Select Department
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

  <option value="HR">
    HR
  </option>
</select>

        {errors.department && (
          <p className="error">
            {errors.department}
          </p>
        )}

       <Button
  type="submit"
>
  {editingEmployee
    ? "Update Employee"
    : "Add Employee"}
</Button>
      </form>
    </div>
  );
}

export default EmployeeForm;