import { vi } from 'vitest';

export function mockBrowserApis(): void {
  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string): MediaQueryList => ({
      matches: false,
      media: query,
      onchange: null,

      addListener: vi.fn(),
      removeListener: vi.fn(),

      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(() => true),
    })),
  );

  vi.spyOn(
    HTMLCanvasElement.prototype,
    'getContext',
  ).mockReturnValue(null);
}

export function restoreBrowserApis(): void {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
}