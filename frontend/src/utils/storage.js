import { initialAnalyses } from "../data/mockData";

const STORAGE_KEY = "smart_cbc_analyses";

// Get saved records from browser storage
export function getAnalyses() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    // Load demo records only on the first visit
    if (saved === null) {
      return initialAnalyses;
    }

    const records = JSON.parse(saved);

    // Make sure stored data is an array
    if (!Array.isArray(records)) {
      throw new Error("Invalid analysis records format.");
    }

    return records;
  } catch (error) {
    console.error("Could not read saved records:", error);
    return [];
  }
}

// Save records in browser storage
export function saveAnalyses(items) {
  if (!Array.isArray(items)) {
    throw new Error("Analysis records must be an array.");
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch (error) {
    console.error("Could not save analysis records:", error);

    throw new Error(
      "Unable to save the analysis. Please check your browser storage."
    );
  }
}

// Find one record using its ID
export function getAnalysisById(id) {
  return getAnalyses().find((item) => item.id === id) || null;
}

// Remove all saved records without restoring demo data
export function clearAnalyses() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    return true;
  } catch (error) {
    console.error("Could not clear analysis records:", error);

    throw new Error("Unable to clear saved records.");
  }
}
