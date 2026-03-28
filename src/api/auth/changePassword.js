import i18n from "../../i18n";
import api from "../api";

export const changePassword = async (pwData) => {
  try {
    const { data } = await api.patch("/auth/change-password", pwData, {
      withCredentials: true
    });

    return {
      success: true,
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS")
    }
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR")
    };
  }
}