import api from "./api";
import API_ENDPOINT from "../constants/API-endpoint";

const authService = {
  login: async (data) => {
    const response = await api.post(API_ENDPOINT.LOGIN, data);
    return response.data;
  },
  register: async (data) => {
    const response = await api.post(API_ENDPOINT.REGISTER, data);
    return response.data;
  },
  logout: async () => {
    const response = await api.post(API_ENDPOINT.LOGOUT);
    return response.data;
  },
};

export default authService;
