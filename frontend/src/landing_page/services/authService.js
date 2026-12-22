import axios from "axios";

const API_URL = "http://localhost:3002/api/auth";

export const signupUser = async (userData) => {
  const response = await axios.post(`${API_URL}/signup`, userData, {
    withCredentials: true,
  });

  return response.data;
};

export const loginUser = async (userData) => {
  const response = await axios.post(`${API_URL}/login`, userData, {
    withCredentials: true,
  });

  return response.data;
};
