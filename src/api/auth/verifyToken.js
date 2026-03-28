import api from "../api";

export const verifyToken = async () => { 
  try {
    const { data } = await api.get("/auth/verify", {
      withCredentials: true
    });

    return {
      success: true,
      data
    };
  } catch (err) {
    return {
      success: false,
      data: null
    }
  }
}