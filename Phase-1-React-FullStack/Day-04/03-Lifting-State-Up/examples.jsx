import { useState } from "react";

function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <input
      type="text"
      placeholder="Search Employee"
      value={searchTerm}
      onChange={(event) =>
        setSearchTerm(
          event.target.value
        )
      }
    />
  );
}

function EmployeeList({
  searchTerm,
}) {
  return (
    <h2>
      Searching for: {searchTerm}
    </h2>
  );
}

function App() {
  const [searchTerm, setSearchTerm] =
    useState("");

  return (
    <>
      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <EmployeeList
        searchTerm={searchTerm}
      />
    </>
  );
}

export default App;