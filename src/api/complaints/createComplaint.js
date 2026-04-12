import api from "../api";
import i18n from "../../i18n";

export const createComplaint = async (payload) => {
  try {
    const { data } = await api.post("/complaint", payload, {
      withCredentials: true
    });

    return {
      success: true,
      message: data?.message || i18n.t('errors.DEFAULT_SUCCESS')
    };
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t('errors.DEFAULT_ERROR'),
      data: null
    };
  }
}