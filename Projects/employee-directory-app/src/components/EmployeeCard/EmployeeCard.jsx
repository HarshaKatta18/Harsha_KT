import { Link } from "react-router-dom";
function EmployeeCard({
  id,
  name,
  email,
  role,
  department,
  deleteEmployee,
}) {
  return (
    <div className="employee-card">
      <h3>
  <Link
    className="employee-link"
    to={`/employee/${id}`}
  >
    {name}
  </Link>
</h3>

      <p>
        <strong>Email:</strong> {email}
      </p>

      <p>
        <strong>Role:</strong> {role}
      </p>

      <p>
        <strong>Department:</strong>{" "}
        {department}
      </p>

      <button
        className="delete-btn"
        onClick={() =>
          deleteEmployee(id)
        }
      >
        Delete
      </button>
    </div>
  );
}

export default EmployeeCard;