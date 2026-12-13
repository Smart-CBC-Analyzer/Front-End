import axios from "axios";

// Backend API configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api",

  headers: {
    "Content-Type": "application/json",
    Accept: "application/json"
  },

  timeout: 15000
});

// Send CBC values to the machine learning API
export async function sendAnalysis(payload) {
  try {
    const response = await api.post("/analyze", payload);

    return response.data;
  } catch (error) {
    // Handle server response errors
    if (error.response) {
      const message =
        error.response.data?.detail ||
        error.response.data?.message ||
        "The analysis request failed.";

      throw new Error(message);
    }

    // Handle connection and timeout errors
    if (error.request) {
      if (error.code === "ECONNABORTED") {
        throw new Error(
          "The request timed out. Please try again."
        );
      }

      throw new Error(
        "Cannot connect to the server. Please check if the backend is running."
      );
    }

    // Handle unexpected errors
    throw new Error(
      error.message || "Something went wrong while sending the analysis."
    );
  }
}

export default api;
