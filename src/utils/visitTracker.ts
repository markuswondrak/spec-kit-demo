const HAS_VISITED_KEY = 'hasVisited';
const LAST_VISIT_KEY = 'lastVisit';

export interface VisitState {
  hasVisited: boolean;
  lastVisit: string | null;
}

export function hasVisited(): boolean {
  try {
    const value = localStorage.getItem(HAS_VISITED_KEY);
    return value === 'true';
  } catch {
    return false;
  }
}

export function getLastVisit(): string | null {
  try {
    return localStorage.getItem(LAST_VISIT_KEY);
  } catch {
    return null;
  }
}

export function getVisitState(): VisitState {
  return {
    hasVisited: hasVisited(),
    lastVisit: getLastVisit(),
  };
}

export function recordVisit(): void {
  try {
    localStorage.setItem(HAS_VISITED_KEY, 'true');
    localStorage.setItem(LAST_VISIT_KEY, new Date().toISOString());
  } catch {
    console.warn('Failed to store visit data in localStorage');
  }
}

export function markVisited(): void {
  recordVisit();
}
