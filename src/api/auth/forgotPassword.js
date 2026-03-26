import api from '../api';
import i18n from '../../i18n';

export const forgotPassword = async (email) => {
  try {
    const { data } = await api.post("/auth/forgot-password", { email });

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