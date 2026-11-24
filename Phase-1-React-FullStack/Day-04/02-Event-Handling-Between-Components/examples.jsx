function EmployeeCard({
  id,
  name,
  deleteEmployee,
}) {
  return (
    <div>
      <h2>{name}</h2>

      <button
        onClick={() =>
          deleteEmployee(id)
        }
      >
        Delete
      </button>
    </div>
  );
}

function App() {
  const deleteEmployee = (id) => {
    console.log(
      `Deleting Employee ${id}`
    );
  };

  return (
    <EmployeeCard
      id={1}
      name="Harsha"
      deleteEmployee={
        deleteEmployee
      }
    />
  );
}

export default App;