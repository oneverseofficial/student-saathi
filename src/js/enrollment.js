import { ACTIVATION_CODES } from "./config.js";
import { CATEGORIES } from "./categories.js";

const STORAGE_KEY = "student-saathi.enrolled-courses.v1";
const categoryIds = new Set(CATEGORIES.map(({ id }) => id));

export function getEnrolledCategories() {
  const saved = window.localStorage.getItem(STORAGE_KEY);
  if (!saved) return [];

  let enrolledIds;
  try {
    enrolledIds = JSON.parse(saved);
  } catch (error) {
    throw new Error("Your saved course access could not be read. Clear this site's saved data to start again.", { cause: error });
  }

  if (!Array.isArray(enrolledIds) || enrolledIds.some((id) => typeof id !== "string")) {
    throw new Error("Your saved course access is invalid. Clear this site's saved data to start again.");
  }

  return [...new Set(enrolledIds.filter((id) => categoryIds.has(id)))];
}

export function isEnrolled(categoryId) {
  return getEnrolledCategories().includes(categoryId);
}

export function activateCourse(categoryId, activationCode) {
  if (!categoryIds.has(categoryId)) {
    throw new Error("This course category is not available.");
  }

  const expectedCode = ACTIVATION_CODES[categoryId];
  const normalizedCode = activationCode.trim().toUpperCase();
  if (!normalizedCode || normalizedCode !== expectedCode) {
    return false;
  }

  const enrolledIds = getEnrolledCategories();
  if (!enrolledIds.includes(categoryId)) {
    enrolledIds.push(categoryId);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(enrolledIds));
    } catch (error) {
      throw new Error("Course access could not be saved on this device. Check your browser storage settings and try again.", { cause: error });
    }
  }

  return true;
}
