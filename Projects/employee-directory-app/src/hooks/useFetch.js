import {
  useEffect,
  useState,
} from "react";

import {
  getEmployees,
} from "../services/employeeService";

export const useFetch = () => {
  const [data, setData] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState("");

  useEffect(() => {
    const fetchEmployees =
      async () => {
        try {
          setLoading(true);

          const response =
            await getEmployees();

          const transformedData =
            response.data.map(
              (employee) => ({
                id: employee.id,
                name:
                  employee.name,
                email:
                  employee.email,
                role:
                  "Software Engineer",
                department:
                  "Development",
              })
            );

          setData(
            transformedData
          );

          setError("");
        } catch (error) {
          setError(
            "Failed to load employees"
          );
        } finally {
          setLoading(false);
        }
      };

    fetchEmployees();
  }, []);

  return {
    data,
    loading,
    error,
  };
};