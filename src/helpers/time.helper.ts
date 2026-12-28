export const TimeHelper = {
  ms: (v: number) => v,
  secondsToMs: (v: number) => v * 1000,
  minutesToMs: (v: number) => v * 60 * 1000,
} as const;