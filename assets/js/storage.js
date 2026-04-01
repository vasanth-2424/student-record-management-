// storage.js
// ----------
// Helper functions for reading/writing student data to LocalStorage.

// Key used in LocalStorage for student records
const STORAGE_KEY = "student_records";

/**
 * Load students from LocalStorage.
 * Returns an array of student objects, or an empty array if nothing is stored.
 */
export function loadStudents() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw);
    // Ensure we always return an array
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Failed to parse students from LocalStorage:", error);
    return [];
  }
}

/**
 * Save the given list of students to LocalStorage as a JSON string.
 * @param {Array} students - list of student objects
 */
export function saveStudents(students) {
  try {
    const serialized = JSON.stringify(students);
    window.localStorage.setItem(STORAGE_KEY, serialized);
  } catch (error) {
    console.error("Failed to save students to LocalStorage:", error);
  }
}

/**
 * Clear all stored students from LocalStorage.
 * (Useful for debugging or resetting the application)
 */
export function clearStudents() {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear students from LocalStorage:", error);
  }
}
