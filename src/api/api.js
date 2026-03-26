import axios from "axios";
import { server } from "../constants/common";
import i18n from "../i18n.js";

const api = axios.create({
  baseURL: server,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use(
  (config) => {
    const currentLanguage = i18n.language || "en";
    config.headers["Accept-Language"] = currentLanguage;

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;