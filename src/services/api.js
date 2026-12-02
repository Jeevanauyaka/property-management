import axios from "axios";

// Optional: only needed if you later connect a real backend.
// The app currently stores data in the browser (localStorage).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000",
});

export default api;
