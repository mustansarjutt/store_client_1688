import api from "../api";
import i18n from "../../i18n";

export const removeFromCart = async (variantId) => {
  try {
    const { data } = await api.delete(`/cart/${variantId}/remove`, {
      withCredentials: true
    });

    return {
      success: true,
      message: data?.message || i18n.t('errors.DEFAULT_SUCCESS')
    };
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t('errors.DEFAULT_ERROR')
    };
  }
}