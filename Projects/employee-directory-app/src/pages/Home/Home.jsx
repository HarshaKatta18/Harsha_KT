import { Link } from "react-router-dom";

import {
  useEmployeeContext,
} from "../../context/EmployeeContext";

function Home() {

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>
          Employee Management System
        </h1>

        <p>
          Manage employee information,
          search employees, view
          details, and maintain records
          efficiently.
        </p>

        <Link
          to="/employees"
          className="hero-btn"
        >
          Explore Employees
        </Link>
      </div>

      <div className="features">
        <div className="feature-card">
          <h3>
            Employee Directory
          </h3>

          <p>
            View and manage employee
            records from a centralized
            dashboard.
          </p>
        </div>

        <div className="feature-card">
          <h3>Smart Search</h3>

          <p>
            Quickly locate employees
            using search
            functionality.
          </p>
        </div>

        <div className="feature-card">
          <h3>
            Employee Details
          </h3>

          <p>
            Access detailed employee
            information through
            dedicated profile pages.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;