const KEY = "iqra_pwa_progress_v1";

export function loadProgress() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export function saveLessonStar(lessonId) {
  const current = loadProgress();
  const next = { ...current, [lessonId]: true };
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}