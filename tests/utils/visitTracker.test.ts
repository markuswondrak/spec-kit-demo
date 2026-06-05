import { recordVisit, getVisitState, hasVisited, getLastVisit } from '@/utils/visitTracker';

describe('visitTracker', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('recordVisit', () => {
    test('sets hasVisited to true in localStorage', () => {
      recordVisit();
      expect(localStorage.getItem('hasVisited')).toBe('true');
    });

    test('sets lastVisit to current ISO timestamp', () => {
      const before = new Date().toISOString();
      recordVisit();
      const after = new Date().toISOString();
      const lastVisit = localStorage.getItem('lastVisit');
      expect(lastVisit).not.toBeNull();
      expect(lastVisit! >= before && lastVisit! <= after).toBe(true);
    });
  });

  describe('getVisitState', () => {
    test('returns hasVisited: false and lastVisit: null for first-time user', () => {
      const state = getVisitState();
      expect(state.hasVisited).toBe(false);
      expect(state.lastVisit).toBeNull();
    });

    test('returns hasVisited: true and lastVisit timestamp after visit', () => {
      recordVisit();
      const state = getVisitState();
      expect(state.hasVisited).toBe(true);
      expect(state.lastVisit).not.toBeNull();
    });
  });

  describe('hasVisited', () => {
    test('returns false when no visit recorded', () => {
      expect(hasVisited()).toBe(false);
    });

    test('returns true after visit recorded', () => {
      recordVisit();
      expect(hasVisited()).toBe(true);
    });

    test('returns false when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('localStorage unavailable');
      });
      expect(hasVisited()).toBe(false);
      vi.restoreAllMocks();
    });
  });

  describe('getLastVisit', () => {
    test('returns null when no visit recorded', () => {
      expect(getLastVisit()).toBeNull();
    });

    test('returns timestamp after visit recorded', () => {
      recordVisit();
      const lastVisit = getLastVisit();
      expect(lastVisit).not.toBeNull();
      expect(typeof lastVisit).toBe('string');
    });

    test('returns null when localStorage throws', () => {
      vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
        throw new Error('localStorage unavailable');
      });
      expect(getLastVisit()).toBeNull();
      vi.restoreAllMocks();
    });
  });
});
