// api/auth.api.js
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  withCredentials: true,
});

export const registerApi = async (username, email, password) => {
  const res = await api.post("/auth/register",{ username, email, password});
  return res;
};

export const loginApi = async (emailOrusername, password) => {
  const res = await api.post("/auth/login",{ emailOrusername, password});
  return res;
};

export const getmeApi = async () => {
  const res = await api.get("/auth/getme");
  return res;
};


export const logoutApi = async () => {
  const res = await api.post("/auth/logout");
  return res;
};