function EmployeeCard({
  name,
  role,
}) {
  return (
    <div>
      <h2>{name}</h2>

      <p>{role}</p>
    </div>
  );
}

function App() {
  return (
    <>
      <EmployeeCard
        name="Harsha"
        role="Software Engineer"
      />

      <EmployeeCard
        name="Ayesha"
        role="Team Lead"
      />
    </>
  );
}

export default App;