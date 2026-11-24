import { useParams } from "react-router-dom";

function EmployeeDetails({
  employees,
}) {
  const { id } = useParams();

  const employee = employees.find(
    (employee) =>
      employee.id === Number(id)
  );

  if (!employee) {
    return (
      <h2>
        Employee Not Found
      </h2>
    );
  }

  return (
    <div className="details-container">
      <div className="details-card">
        <h1>{employee.name}</h1>

        <p>
          <strong>Email:</strong>{" "}
          {employee.email}
        </p>

        <p>
          <strong>Role:</strong>{" "}
          {employee.role}
        </p>

        <p>
          <strong>Department:</strong>{" "}
          {employee.department}
        </p>
      </div>
    </div>
  );
}

export default EmployeeDetails;