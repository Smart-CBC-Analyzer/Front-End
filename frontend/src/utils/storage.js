import { initialAnalyses } from "../data/mockData";

const STORAGE_KEY = "smart_cbc_analyses";

// Get saved records from browser storage
export function getAnalyses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    return saved ? JSON.parse(saved) : initialAnalyses;
  } catch (error) {
    console.error("Could not read saved records:", error);
    return initialAnalyses;
  }
}

// Save records in browser storage
export function saveAnalyses(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// Find one record using its ID
export function getAnalysisById(id) {
  return getAnalyses().find((item) => item.id === id);
}
