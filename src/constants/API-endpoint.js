const API_ENDPOINT = {
  PRODUCTS: "/products",
  PRODUCT_DETAILS: (id) => `/products/${id}`,
  LOGIN: "/auth/login",
  REGISTER: "/auth/register",
  LOGOUT: "/auth/logout",
  ORDERS: "/orders",
};

export default API_ENDPOINT;
