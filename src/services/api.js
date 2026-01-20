import axios from "axios";

const BASE_URL = "http://localhost:5000/employees";

export const getEmployees = () => {
  return axios.get(BASE_URL);
};

export const addEmployee = (employee) => {
  return axios.post(BASE_URL, employee);
};