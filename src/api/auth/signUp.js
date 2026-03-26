import api from '../api';
import i18n from '../../i18n';

export const signUpApi = async (userDetails) => {
  try {
    const { data } = await api.post("/auth/sign-up", userDetails);

    return {
      success: true,
      data,
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS")
    };
  } catch(err) {
    return {
      success: false,
      data: null,
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR")
    };
  }
}