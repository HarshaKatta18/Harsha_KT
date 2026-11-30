import {
  useEffect,
  useState,
} from "react";

function Employees() {
  const [employees, setEmployees] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees =
    async () => {
      try {
        setLoading(true);

        // Simulated API call

        const response =
          await fetch(
            "https://jsonplaceholder.typicode.com/users"
          );

        const data =
          await response.json();

        setEmployees(data);

        setError("");
      } catch (error) {
        setError(
          "Failed to load employees"
        );
      } finally {
        setLoading(false);
      }
    };

  if (loading) {
    return (
      <h2>Loading...</h2>
    );
  }

  if (error) {
    return (
      <h2>{error}</h2>
    );
  }

  if (
    employees.length === 0
  ) {
    return (
      <h2>
        No Employees Found
      </h2>
    );
  }

  return (
    <div>
      Total Employees:
      {employees.length}
    </div>
  );
}

export default Employees;