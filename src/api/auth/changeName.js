import api from "../api";
import i18n from "../../i18n";

export const changeName = async (payload) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return {
      success: false,
      message: i18n.t('errors.DEFAULT_ERROR')
    };
  }

  try {
    const { data } = await api.patch("/user/change-name", payload, {
      headers: {
        Authorization: `Bearer ${token}`
      }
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