export const durations = {
  fast: 0.25,
  base: 0.6,
  slow: 1,
  page: 0.7,
} as const;

export const eases = {
  out: [0.22, 1, 0.36, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
  gsapOut: "expo.out",
  gsapInOut: "power3.inOut",
} as const;

export const stagger = 0.06;
