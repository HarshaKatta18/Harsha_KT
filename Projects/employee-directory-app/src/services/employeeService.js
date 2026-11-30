import axios from "axios";

const BASE_URL =
  import.meta.env.VITE_API_URL ;

export const getEmployees = () => {
  return axios.get(BASE_URL);
};

export const createEmployee = (
  employee
) => {
  return axios.post(
    BASE_URL,
    employee
  );
};

export const deleteEmployeeApi = (
  id
) => {
  return axios.delete(
    `${BASE_URL}/${id}`
  );
};

export const updateEmployeeApi = (
  id,
  employee
) => {
  return axios.put(
    `${BASE_URL}/${id}`,
    employee
  );
};