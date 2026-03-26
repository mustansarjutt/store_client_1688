import api from "../api";
import i18n from "../../i18n";

export const getUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) {
    return {
      success: false,
      message: i18n.t('errors.DEFAULT_ERROR'),
      data: null
    };
  }

  try {
    const { data } = await api.get("user/me", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    return {
      success: true,
      message: i18n.t('errors.DEFAULT_SUCCESS'),
      data: data
    };
  } catch (err) {
    return {
      success: false,
      message: i18n.t('errors.DEFAULT_ERROR'),
      data: null
    };
  }
}