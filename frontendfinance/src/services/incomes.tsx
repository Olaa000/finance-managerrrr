import api from "./api";

export const getIncomes = async () => {
  const res = await api.get("/v1/incomes");
  return res.data;
};

export const createIncome = async (data: {
  name: string;
  description?: string;
  amount: number;
  date: string;
}) => {
  const res = await api.post("/v1/incomes", data);
  return res.data;
};

export const deleteIncome = async (id: string) => {
  const res = await api.delete(`/v1/incomes/${id}`);
  return res.data;
};
