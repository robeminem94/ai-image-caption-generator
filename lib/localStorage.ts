import type { SavedImageResult } from "@/lib/types";

const LATEST_RESULT_KEY = "ai-image-caption-generator:latest-result";
const SAVED_RESULTS_KEY = "ai-image-caption-generator:saved-results";
const STORAGE_CHANGE_EVENT = "ai-image-caption-generator:storage-change";
const MAX_SAVED_RESULTS = 25;

let latestResultCache: SavedImageResult | null | undefined;
let savedResultsCache: SavedImageResult[] | undefined;

function isBrowser() {
  return typeof window !== "undefined";
}

type StorageName = "localStorage" | "sessionStorage";

// Reading `window.localStorage` itself throws when the browser blocks storage.
function readItem(storage: StorageName, key: string) {
  try {
    return window[storage].getItem(key);
  } catch {
    return null;
  }
}

function writeItem(storage: StorageName, key: string, value: unknown) {
  try {
    window[storage].setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

function removeItem(storage: StorageName, key: string) {
  try {
    window[storage].removeItem(key);
  } catch {
    // Storage is blocked, so there is nothing to remove.
  }
}

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function notifyStorageSubscribers() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
}

export function subscribeToResultStorage(onStoreChange: () => void) {
  if (!isBrowser()) return () => undefined;

  function handleStorageChange() {
    savedResultsCache = undefined;
    onStoreChange();
  }

  // Changes made in another tab while nothing was subscribed were missed.
  savedResultsCache = undefined;

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener(STORAGE_CHANGE_EVENT, handleStorageChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener(STORAGE_CHANGE_EVENT, handleStorageChange);
  };
}

export function createResultId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

// The latest result is not saved by the user, so it lives only as long as the tab.
export function getLatestResult() {
  if (!isBrowser()) return null;
  if (latestResultCache !== undefined) return latestResultCache;

  // Earlier versions kept the full image in localStorage.
  removeItem("localStorage", LATEST_RESULT_KEY);
  latestResultCache = safeParse<SavedImageResult | null>(readItem("sessionStorage", LATEST_RESULT_KEY), null);
  return latestResultCache;
}

export function setLatestResult(result: SavedImageResult) {
  if (!isBrowser()) return;

  // The cache keeps the result available in this tab even if it cannot be stored.
  latestResultCache = result;
  removeItem("localStorage", LATEST_RESULT_KEY);
  removeItem("sessionStorage", LATEST_RESULT_KEY);
  if (!writeItem("sessionStorage", LATEST_RESULT_KEY, result)) {
    writeItem("sessionStorage", LATEST_RESULT_KEY, { ...result, imagePreview: undefined });
  }
  notifyStorageSubscribers();
}

export function clearLatestResult() {
  if (!isBrowser()) return;
  latestResultCache = null;
  removeItem("sessionStorage", LATEST_RESULT_KEY);
  notifyStorageSubscribers();
}

function readSavedResults() {
  return safeParse<SavedImageResult[]>(readItem("localStorage", SAVED_RESULTS_KEY), []);
}

export function getSavedResults() {
  if (!isBrowser()) return [];
  if (savedResultsCache !== undefined) return savedResultsCache;

  savedResultsCache = readSavedResults();
  return savedResultsCache;
}

/** Returns false when the browser could not store the result, for example because storage is full. */
export function saveResult(result: SavedImageResult) {
  if (!isBrowser()) return false;

  // Read storage instead of the cache, so results saved in another tab are kept.
  const existing = readSavedResults().filter((item) => item.id !== result.id);
  const next = [result, ...existing].slice(0, MAX_SAVED_RESULTS);
  if (!writeItem("localStorage", SAVED_RESULTS_KEY, next)) return false;

  savedResultsCache = next;
  notifyStorageSubscribers();
  return true;
}

export function deleteSavedResult(id: string) {
  if (!isBrowser()) return false;

  const next = readSavedResults().filter((item) => item.id !== id);
  if (!writeItem("localStorage", SAVED_RESULTS_KEY, next)) return false;

  savedResultsCache = next;
  notifyStorageSubscribers();
  return true;
}
