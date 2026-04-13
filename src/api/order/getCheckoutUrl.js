import api from "../api";
import i18n from "../../i18n";

export const getCheckoutUrl = async (orderId) => {
  try {
    const { data } = await api.get(`/order/${orderId}/checkout-url`, {
      withCredentials: true
    });

    return {
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS"),
      success: true,
      data
    };
  } catch(err) {
    return {
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR"),
      success: false,
      data: null
    };
  }
}