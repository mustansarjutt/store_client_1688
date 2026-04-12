import api from "../api";
import i18n from "../../i18n";

export const getAllProducts = async (filters = {}) => {
  try {
    const params = Object.fromEntries(
      Object.entries(filters).filter(([_, value]) => value !== undefined && value !== "")
    );

    const { data } = await api.get("/product", { params });

    return {
      success: true,
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS"),
      data: data
    };

  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR"),
      data: null
    };
  }
};