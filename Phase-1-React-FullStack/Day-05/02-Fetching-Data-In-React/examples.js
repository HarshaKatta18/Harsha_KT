// Basic Fetch Request

fetch(
  "https://jsonplaceholder.typicode.com/users"
)
  .then((response) =>
    response.json()
  )
  .then((data) =>
    console.log(data)
  );

// Async/Await Example

async function fetchUsers() {
  try {
    const response =
      await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

    const users =
      await response.json();

    console.log(users);
  } catch (error) {
    console.error(error);
  }
}

fetchUsers();

// React Example

import {
  useState,
  useEffect,
} from "react";

function Employees() {
  const [employees, setEmployees] =
    useState([]);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees =
    async () => {
      const response =
        await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

      const data =
        await response.json();

      setEmployees(data);
    };

  return (
    <div>
      Total Employees:
      {employees.length}
    </div>
  );
}