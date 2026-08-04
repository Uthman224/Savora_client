import api from "./api";
import { categories as mockCategories } from "../data/categories";

const USE_MOCK = false;

export const categoryService = {
  getAll: async () => {
    if (USE_MOCK) return Promise.resolve(mockCategories);
    const { data } = await api.get("/categories");
    return data.categories || data;
  },
  create: async (payload) => {
    if (USE_MOCK) return Promise.resolve({ ...payload, _id: `c${Date.now()}` });
    const { data } = await api.post("/categories", payload);
    return data.category;
  },
  update: async (id, payload) => {
    if (USE_MOCK) return Promise.resolve({ ...payload, _id: id });
    try {
    const { data } = await api.put(`/categories/${id}`, payload);
    return {...payload, _id: id};
    } catch (err) {
      console.log(err.response.data)
    }
  },
  remove: async (id) => {
    if (USE_MOCK) return Promise.resolve({ ok: true, id });
    const { data } = await api.delete(`/categories/${id}`);
    return data;
  },
};
