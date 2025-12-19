import api from "./api";

export const changePassword = async (oldPassword: string, newPassword: string) => {
  try {
    const resp = await api.post("/v1/users/change-password", {
      oldPassword,
      newPassword,
    });
    return resp.data;
  } catch (err: any) {
    // Можна пробросити помилку далі
    throw err.response?.data || { message: "Не вдалося змінити пароль" };
  }
};
