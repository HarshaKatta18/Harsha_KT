// GET Request

fetch(
  "https://jsonplaceholder.typicode.com/users"
);

// POST Request

fetch(
  "https://jsonplaceholder.typicode.com/users",
  {
    method: "POST",
    headers: {
      "Content-Type":
        "application/json",
    },
    body: JSON.stringify({
      name: "Harsha",
      role: "Developer",
    }),
  }
);

// Sample JSON Object

const employee = {
  id: 1,
  name: "Harsha",
  email: "harsha@example.com",
};

// Sample JSON Array

const employees = [
  {
    id: 1,
    name: "Harsha",
  },
  {
    id: 2,
    name: "Ayesha",
  },
];