import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams,
} from "react-router-dom";

function Home() {
  return <h1>Home Page</h1>;
}

function Employees() {
  return (
    <>
      <h1>Employees Page</h1>

      <Link to="/employee/1">
        View Employee 1
      </Link>
    </>
  );
}

function EmployeeDetails() {
  const { id } = useParams();

  return (
    <h1>Employee ID: {id}</h1>
  );
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>

        <Link to="/employees">
          Employees
        </Link>
      </nav>

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/employees"
          element={<Employees />}
        />

        <Route
          path="/employee/:id"
          element={
            <EmployeeDetails />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;