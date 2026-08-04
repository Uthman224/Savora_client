import api from "./api";
import { foods, foods as mockFoods } from "../data/foods";

// Toggle to use real API vs mock data.
const USE_MOCK = false;

export const foodService = {
  getAll: async () => {
    if (USE_MOCK) return Promise.resolve(mockFoods);
    const { data } = await api.get("/foods");
    return data.foods || data;
  },
  getById: async (id) => {
    if (USE_MOCK) return Promise.resolve(mockFoods.find((f) => f._id === id));
    const { data } = await api.get(`/foods/${id}`);
    return data.food;
  },
  create: async (payload) => {
    if (USE_MOCK) return Promise.resolve({ ...payload, _id: `f${Date.now()}` });
    const { data } = await api.post("/foods", payload);
    console.log(data)
    return data;
  },
  update: async (id, payload) => {
    if (USE_MOCK) return Promise.resolve({ ...payload, _id: id });
    const { data } = await api.put(`/foods/${id}`, payload);
    return data;
  },
  remove: async (id) => {
      console.log("Deleting ID:", id);
    if (USE_MOCK) return Promise.resolve({ ok: true, id });
    const { data } = await api.delete(`/foods/${id}`);
    return data;
  },
};
