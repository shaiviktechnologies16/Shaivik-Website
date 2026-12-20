export const BREAKPOINTS = {
  mobile: {
    max: 649,
  },
  tablet: {
    min: 650,
    max: 1299,
  },
  desktop: {
    min: 1300,
  },
} as const;

export type Breakpoint = keyof typeof BREAKPOINTS;
