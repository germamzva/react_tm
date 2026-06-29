import api from "./axios";

// login
export const login = async (inputs) => {
  try {
    return await api.post(`${import.meta.env.VITE_API_URL}auth/login`, inputs);
  } catch (error) {
    return error.response;
  }
};

// register
export const register = async (inputs) => {
  try {
    return await api.post(
      `${import.meta.env.VITE_API_URL}auth/register`,
      inputs,
    );
  } catch (error) {
    return error.response;
  }
};

// logout
export const logout = async () => {
  try {
    return await api.post(`${import.meta.env.VITE_API_URL}auth/logout`);
  } catch (error) {
    return error.response;
  }
};
