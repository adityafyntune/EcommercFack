import axios from "axios";

const API = axios.create({
  baseURL: "https://fakestoreapi.com",
});

export const getProducts = () => API.get("/products").then((res) => res.data);
export const getProduct = (id) =>
  API.get(`/products/${id}`).then((res) => res.data);
