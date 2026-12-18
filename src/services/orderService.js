import api from "./api";
import API_ENDPOINT from "../constants/API-endpoint";

const orderService = {
  createOrder: async (data) => {
    const response = await api.post(API_ENDPOINT.ORDERS, data);
    return response.data;
  },
  getOrders: async () => {
    const response = await api.get(API_ENDPOINT.ORDERS);
    return response.data;
  },
};

export default orderService;
