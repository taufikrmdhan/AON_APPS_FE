import axios from "axios";

const API_URL = "http://localhost:3000"; // backend port

export const getProducts = () => axios.get(`${API_URL}/products`).then(res => res.data);
export const getOrders = (userId) => axios.get(`${API_URL}/orders/${userId}`).then(res => res.data);
export const createOrder = (order) => axios.post(`${API_URL}/orders`, order).then(res => res.data);
export const updateOrderStatus = (orderId, status) => axios.put(`${API_URL}/orders/${orderId}/status`, { status }).then(res => res.data);