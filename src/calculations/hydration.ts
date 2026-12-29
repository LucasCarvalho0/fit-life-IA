/** Daily hydration estimate shared by onboarding and app screens. */
export function calculateWaterTargetMl(weightKg: number): number {
  if (!Number.isFinite(weightKg) || weightKg <= 0) return 3000;
  return Math.min(6000, Math.max(1000, Math.round(weightKg * 40)));
}
