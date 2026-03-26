import api from "../api";

export const verifyToken = async () => {
  const token = localStorage.getItem("token");

  if (!token) {
    return {
      success: false,
      data: null,
      token: null
    };
  } 

  try {
    const { data } = await api.get("/auth/verify", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });


    return {
      success: true,
      data,
      token
    };
  } catch (err) {
    return {
      success: false,
      data: null,
      token: null
    }
  }
}