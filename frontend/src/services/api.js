import axios from "axios";

// Backend address
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json"
  }
});

// Send CBC values to the backend
export async function sendAnalysis(payload) {
  const response = await api.post("/analyze", payload);
  return response.data;
}

export default api;
