import axios from "axios";

export const axiosClient = axios.create({
  baseURL: "https://localhost:1337/admin/api",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_STRAPI_API_KEY}`,
  },
});
