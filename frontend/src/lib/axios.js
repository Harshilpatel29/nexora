import axios from 'axios';

const baseURL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.PROD
    ? "https://nexora-6ld3.onrender.com/api"
    : "http://localhost:5000/api");

export const axiosInstance = axios.create({
  baseURL,
  withCredentials: true, // send cookies with the req
});