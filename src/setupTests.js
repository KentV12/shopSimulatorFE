import "@testing-library/jest-dom";

// Polyfill window.matchMedia for jsdom (required by react-bootstrap Offcanvas).
// Using a plain function so CRA's resetMocks: true doesn't clear its return value.
if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}
