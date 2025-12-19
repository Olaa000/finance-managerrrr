import api from "./api";

export const getExpenses = async () => {
  const res = await api.get("/v1/expenses");
  return res.data;
};

export const createExpense = async (data: {
  name: string;
  description?: string;
  amount: number;
  date: string;
}) => {
  const res = await api.post("/v1/expenses", data);
  return res.data;
};

export const deleteExpense = async (id: string) => {
  const res = await api.delete(`/v1/expenses/${id}`);
  return res.data;
};
