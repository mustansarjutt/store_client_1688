import api from "../api";
import i18n from "../../i18n";

export const uploadAvatar = async (payload) => {
  try {
    const { data } = await api.patch("/user/upload-avatar", payload, {
      withCredentials: true,
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return {
      success: true,
      message: data?.message || i18n.t("errors.DEFAULT_SUCCESS"),
      data
    };
  } catch (err) {
    return {
      success: false,
      message: err?.response?.data?.message || i18n.t("errors.DEFAULT_ERROR"),
      data: null
    };
  }
}