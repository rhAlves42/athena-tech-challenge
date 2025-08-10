// jest.setup.ts
import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";

// Ensure cleanup after each test (React 18 best practice)
afterEach(() => {
  cleanup();
});

// Optional: silence React 18 act() warnings in console for async
const consoleError = console.error;
console.error = (...args) => {
  if (/Warning.*not wrapped in act/.test(args[0])) {
    return;
  }
  consoleError(...args);
};

global.PointerEvent = class extends MouseEvent {
  constructor(type, props) {
    super(type, props);
  }
};
