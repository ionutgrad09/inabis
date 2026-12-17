import '@testing-library/jest-dom';
import {MotionGlobalConfig} from 'framer-motion';

// Animations never settle in jsdom - skip them so exits unmount immediately.
MotionGlobalConfig.skipAnimations = true;

// jsdom lacks these browser APIs used by framer-motion and the layout.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}

beforeAll(() => {
  window.IntersectionObserver = IntersectionObserverStub;
  window.scrollTo = () => {};
  window.matchMedia = window.matchMedia || ((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }));
});

afterEach(() => {
  window.localStorage.clear();
});
