import api from "../api";
import i18n from "../../i18n";

export const getAllAddresses = async () => {
  try {
    const { data } = await api.get("/address/all", {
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
      message: err?.response?.data?.message || i18n.t('errors.DEFAULT_ERROR'),
      data: null
    };
  }
}