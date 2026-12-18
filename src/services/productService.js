import api from "./api";
import API_ENDPOINT from "../constants/API-endpoint";

const productService = {
  getProducts: async (params) => {
    const response = await api.get(API_ENDPOINT.PRODUCTS, { params });
    return response.data;
  },
  getProductById: async (id) => {
    const response = await api.get(API_ENDPOINT.PRODUCT_DETAILS(id));
    return response.data;
  },
};

export default productService;
