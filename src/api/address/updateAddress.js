import api from "../api";
import i18n from "../../i18n";

export const updateAddress = async (id, payload) => {
  const token = localStorage.getItem("token");

  if (!token) {
    return {
      success: false,
      message: i18n.t('errors.DEFAULT_ERROR'),
      data: null
    };
  }

  try {
    const { data } = await api.patch(`/address/${id}/update`, payload, {
      headers: {
        Authorization: `Bearer ${token}`
      }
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