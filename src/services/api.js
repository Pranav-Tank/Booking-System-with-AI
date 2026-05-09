import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

export const getServices = async (params = {}) => {
  const response = await apiClient.get("/services", { params });
  return response.data;
};

export const getTopServices = async () => {
  const response = await apiClient.get("/services/top");
  return response.data;
};

export const getServiceById = async (id) => {
  const response = await apiClient.get(`/services/${id}`);
  return response.data;
};

export const getServiceSlots = async (id, date) => {
  const response = await apiClient.get(`/services/${id}/slots`, {
    params: date ? { date } : {},
  });
  return response.data;
};

export const getCategories = async () => {
  const response = await apiClient.get("/categories");
  return response.data;
};

export const getBookings = async (params = {}) => {
  const response = await apiClient.get("/bookings", { params });
  return response.data;
};

export const createBooking = async (payload) => {
  const response = await apiClient.post("/bookings", payload);
  return response.data;
};

export const updateBookingStatus = async (id, status) => {
  const response = await apiClient.patch(`/bookings/${id}/status`, { status });
  return response.data;
};

export const getBlogs = async (params = {}) => {
  const response = await apiClient.get("/blogs", { params });
  return response.data;
};
