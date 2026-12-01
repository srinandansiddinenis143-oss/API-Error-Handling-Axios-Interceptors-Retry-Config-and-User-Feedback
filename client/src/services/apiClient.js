import axios from "axios";

// A single, shared Axios instance. Base URL comes from client/.env.development.
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Request interceptor: attach the auth token on the way out.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle global errors on the way back.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Session missing or expired: send the user to log in (once).
      localStorage.removeItem("token");
      if (window.location.pathname !== "/login") {
        window.location.href = "/login";
      }
    } else if (status >= 500) {
      window.alert("Something went wrong on our side. Please try again in a moment.");
    }
    // 400 / 404 / 409 etc. pass through: the component decides how to show them.

    // Always re-throw so callers (and TanStack Query) still see the failure.
    return Promise.reject(error);
  }
);

export default apiClient;
