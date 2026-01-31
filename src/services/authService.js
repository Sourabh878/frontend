import axios from "axios";

const API = import.meta.env.VITE_API_BASE_URL;

const API_URL = `${API}/api/auth`;

export const register = (data) => {
  return axios.post(`${API_URL}/register`, data);
};

export const login = (data) => {
  return axios.post(`${API_URL}/login`, data);
};
