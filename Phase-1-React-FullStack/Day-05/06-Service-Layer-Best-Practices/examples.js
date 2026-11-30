import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_URL;

// READ

export const getEmployees = () => {
  return axios.get(BASE_URL);
};

// CREATE

export const createEmployee = (
  employee
) => {
  return axios.post(
    BASE_URL,
    employee
  );
};

// UPDATE

export const updateEmployeeApi = (
  id,
  employee
) => {
  return axios.put(
    `${BASE_URL}/${id}`,
    employee
  );
};

// DELETE

export const deleteEmployeeApi = (
  id
) => {
  return axios.delete(
    `${BASE_URL}/${id}`
  );
};