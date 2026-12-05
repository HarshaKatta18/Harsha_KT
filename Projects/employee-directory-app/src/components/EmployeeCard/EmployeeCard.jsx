import { Link } from "react-router-dom";
import React from "react";  
function EmployeeCard({
  id,
  name,
  email,
  role,
  department,
  deleteEmployee,
  editEmployee,
}) {
  //if want to test error boundary, uncomment the below code
//   if (name === "Leanne Graham") {
//   throw new Error(
//     "Testing Error Boundary"
//   );
// }
  console.log(
  "EmployeeCard Rendered",
  name
);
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

      <button
        className="edit-btn"
        onClick={() =>
          editEmployee(id)
        }
      >
        Edit
      </button>
    </div>
  );
}

export default React.memo(EmployeeCard);