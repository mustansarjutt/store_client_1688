import api from "../api";
import i18n from "../../i18n";

export const getUserComplaints = async (page) => {
  try {
    const { data } =  await api.get("/complaint", {
      withCredentials: true,
      params: {
        page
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