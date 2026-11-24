import { useState } from "react";

function EmployeeForm() {
  const [name, setName] = useState("");
  const [email, setEmail] =
    useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name || !email) {
      alert("All fields are required");
      return;
    }

    alert(
      `Name: ${name}, Email: ${email}`
    );

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(event) =>
          setName(event.target.value)
        }
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(event) =>
          setEmail(event.target.value)
        }
      />

      <button type="submit">
        Submit
      </button>
    </form>
  );
}

export default EmployeeForm;