// Import base test and expect from Playwright
import { test as base, expect } from '@playwright/test';

// Extend the base test if needed
export const test = base.extend({
  // Add custom fixtures here if needed
});

// Export expect for use in tests
export { expect };
