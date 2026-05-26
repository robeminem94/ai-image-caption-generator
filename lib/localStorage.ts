import type { SavedImageResult } from "@/lib/types";

const LATEST_RESULT_KEY = "ai-image-caption-generator:latest-result";
const SAVED_RESULTS_KEY = "ai-image-caption-generator:saved-results";
const STORAGE_CHANGE_EVENT = "ai-image-caption-generator:storage-change";
const MAX_SAVED_RESULTS = 25;

let latestResultCache: SavedImageResult | null | undefined;
let savedResultsCache: SavedImageResult[] | undefined;

function isBrowser() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function safeParse<T>(value: string | null, fallback: T): T {
  if (!value) return fallback;

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

function resetStorageCaches() {
  latestResultCache = undefined;
  savedResultsCache = undefined;
}

function notifyStorageSubscribers() {
  if (!isBrowser()) return;
  window.dispatchEvent(new Event(STORAGE_CHANGE_EVENT));
}

export function subscribeToResultStorage(onStoreChange: () => void) {
  if (!isBrowser()) return () => undefined;

  function handleStorageChange() {
    resetStorageCaches();
    onStoreChange();
  }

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

export function getLatestResult() {
  if (!isBrowser()) return null;
  if (latestResultCache !== undefined) return latestResultCache;

  latestResultCache = safeParse<SavedImageResult | null>(localStorage.getItem(LATEST_RESULT_KEY), null);
  return latestResultCache;
}

export function setLatestResult(result: SavedImageResult) {
  if (!isBrowser()) return;
  latestResultCache = result;
  localStorage.setItem(LATEST_RESULT_KEY, JSON.stringify(result));
  notifyStorageSubscribers();
}

export function getSavedResults() {
  if (!isBrowser()) return [];
  if (savedResultsCache !== undefined) return savedResultsCache;

  savedResultsCache = safeParse<SavedImageResult[]>(localStorage.getItem(SAVED_RESULTS_KEY), []);
  return savedResultsCache;
}

export function saveResult(result: SavedImageResult) {
  if (!isBrowser()) return [];

  const existing = getSavedResults().filter((item) => item.id !== result.id);
  const next = [result, ...existing].slice(0, MAX_SAVED_RESULTS);
  savedResultsCache = next;
  localStorage.setItem(SAVED_RESULTS_KEY, JSON.stringify(next));
  notifyStorageSubscribers();
  return next;
}

export function deleteSavedResult(id: string) {
  if (!isBrowser()) return [];

  const next = getSavedResults().filter((item) => item.id !== id);
  savedResultsCache = next;
  localStorage.setItem(SAVED_RESULTS_KEY, JSON.stringify(next));
  notifyStorageSubscribers();
  return next;
}
