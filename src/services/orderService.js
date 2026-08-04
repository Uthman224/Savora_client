import api from "./api";
import { orders as mockOrders } from "../data/orders";

const USE_MOCK = true;

export const orderService = {
  getAll: async () => {
    if (USE_MOCK) return Promise.resolve(mockOrders);
    const { data } = await api.get("/orders");
    return data.orders || data;
  },
  create: async (payload) => {
    if (USE_MOCK) return Promise.resolve({ ...payload, _id: `o${Date.now()}`, status: "Pending" });
    const { data } = await api.post("/orders", payload);
    return data;
  },
  updateStatus: async (id, status) => {
    if (USE_MOCK) return Promise.resolve({ _id: id, status });
    const { data } = await api.put(`/orders/${id}`, { status });
    return data;
  },
};
