import api from '../api';
import i18n from '../../i18n';

export const otpVerification = async (verificationData) => {
  try {
    const { data } = await api.post("/auth/verify-otp", verificationData);

    return {
      success: true,
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS")
    };
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR")
    }
  }
}