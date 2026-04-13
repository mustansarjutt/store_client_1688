import api from "../api";
import i18n from "../../i18n";

export const getUserOrders = async ({ page, limit }) => {
  try {
    const { data } = await api.get("order", {
      withCredentials: true,
      params: {
        page,
        limit
      }
    });

    return {
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS"),
      success: true,
      data
    };
  } catch (err) {
    return {
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR"),
      success: false,
      data: null
    }
  }
}