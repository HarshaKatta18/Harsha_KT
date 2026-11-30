import EmployeeCard from "../EmployeeCard/EmployeeCard";

function EmployeeList({
  employees,
  deleteEmployee,
  editEmployee,
}) {
  return (
    <div className="employee-grid">
      {employees.map((employee) => (
        <EmployeeCard
          key={employee.id}
          id={employee.id}
          name={employee.name}
          email={employee.email}
          role={employee.role}
          department={employee.department}
          deleteEmployee={deleteEmployee}
          editEmployee={editEmployee}
        />
      ))}
    </div>
  );
}

export default EmployeeList;