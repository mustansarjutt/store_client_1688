import api from "../api";
import i18n from "../../i18n";

export const decreaseItem = async (variantId) => {
  try {
    const { data } = await api.patch(`/cart/${variantId}/decrease`, {}, {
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