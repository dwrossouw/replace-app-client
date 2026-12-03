import axios from "axios";

const service = axios.create({
  baseURL: `${import.meta.env.VITE_SERVER_URL}/api`,
});

service.interceptors.request.use((config) => {
  const authToken = localStorage.getItem("authToken");
  if (authToken) {
    config.headers.authorization = `Bearer ${authToken}`;
  }
  return config;
});

// Detect invalid or expired authentication tokens.
service.interceptors.response.use(
  (response) => response,
  (error) => {
    const authToken = localStorage.getItem("authToken");
    const requestToken = error.config?.headers?.authorization;

    if (
      error.response?.status === 401 &&
      authToken &&
      requestToken === `Bearer ${authToken}` &&
      error.config?.url !== "/auth/login" &&
      error.config?.url !== "/auth/signup"
    ) {
      localStorage.removeItem("authToken");

      // Notify the authentication context that the session has expired.
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(error);
  },
);

export default service;
