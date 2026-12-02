const localApiUrl = "http://localhost:5000";

export const API_BASE_URL =
  process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === "production" ? "" : localApiUrl);

export const SOCKET_URL =
  process.env.REACT_APP_SOCKET_URL || API_BASE_URL || window.location.origin;

export const apiUrl = (path) => `${API_BASE_URL}${path}`;
