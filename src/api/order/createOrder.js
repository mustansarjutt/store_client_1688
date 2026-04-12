import api from "../api";
import i18n from "../../i18n";

export const createOrder = async (payload) => {
  try {
    const { data } = await api.post("/order", payload, {
      withCredentials: true
    });

    return {
      success: true,
      message: data?.message || i18n.t('errors.DEFAULT_SUCCESS'),
      data
    };
  } catch (err) {
    return {
      success: false,
      data: null,
      message: err?.response?.data?.message || i18n.t('errors.DEFAULT_ERROR')
    };
  }
}