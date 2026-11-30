export type MotionProfile = "full" | "balanced" | "reduced";

export function getMotionProfile(): MotionProfile {
  if (typeof window === "undefined") return "reduced";

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return "reduced";
  }

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const narrow = window.matchMedia("(max-width: 900px)").matches;

  if (coarse || narrow) return "balanced";
  return "full";
}
