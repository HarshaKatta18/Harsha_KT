import axios from "axios";

const BASE_URL =
  "https://jsonplaceholder.typicode.com/users";

// GET

async function getUsers() {
  try {
    const response =
      await axios.get(
        BASE_URL
      );

    console.log(
      response.data
    );
  } catch (error) {
    console.error(error);
  }
}

// POST

async function createUser() {
  try {
    const response =
      await axios.post(
        BASE_URL,
        {
          name: "Harsha",
          email:
            "harsha@gmail.com",
        }
      );

    console.log(
      response.data
    );
  } catch (error) {
    console.error(error);
  }
}

// PUT

async function updateUser() {
  try {
    const response =
      await axios.put(
        `${BASE_URL}/1`,
        {
          id: 1,
          name:
            "Harsha Updated",
        }
      );

    console.log(
      response.data
    );
  } catch (error) {
    console.error(error);
  }
}

// DELETE

async function deleteUser() {
  try {
    await axios.delete(
      `${BASE_URL}/1`
    );

    console.log(
      "User Deleted"
    );
  } catch (error) {
    console.error(error);
  }
}