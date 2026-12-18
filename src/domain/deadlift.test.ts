import { expect, it } from "vitest";
import { earnDeadliftMedal } from "./deadlift";

it("does not earn next medal when set three is less than required", () => {
  const sets = [
    { kg: 55, reps: 8, controlled: true },
    { kg: 55, reps: 8, controlled: true },
    { kg: 55, reps: 6, controlled: true },
  ];
  expect(earnDeadliftMedal(sets, 55)).toBe(false);
});
