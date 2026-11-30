import axios from "axios";

const BASE_URL =
  "https://jsonplaceholder.typicode.com/users";

// CREATE

async function createEmployee() {
  const response =
    await axios.post(
      BASE_URL,
      {
        name: "Harsha",
        role: "Developer",
      }
    );

  console.log(
    response.data
  );
}

// READ

async function getEmployees() {
  const response =
    await axios.get(BASE_URL);

  console.log(
    response.data
  );
}

// UPDATE

async function updateEmployee() {
  const response =
    await axios.put(
      `${BASE_URL}/1`,
      {
        id: 1,
        name:
          "Harsha Updated",
        role:
          "Senior Developer",
      }
    );

  console.log(
    response.data
  );
}

// DELETE

async function deleteEmployee() {
  await axios.delete(
    `${BASE_URL}/1`
  );

  console.log(
    "Employee Deleted"
  );
}