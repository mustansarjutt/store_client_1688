import api from "../api";

export const getProduct = async (slug) => {
  try {
    const { data } = await api.get(`/product/${slug}`);

    return {
      success: true,
      data
    };
  } catch (err) {
    return {
      success: false,
      data: null
    };
  }
}