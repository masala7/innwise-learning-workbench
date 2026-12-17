import { describe, expect, it } from "vitest";
import { calculateProgress } from "@/lib/workbench-data";

describe("field checklist progress", () => {
  it("rounds completion to the nearest whole percent", () => {
    expect(calculateProgress(2, 5)).toBe(40);
    expect(calculateProgress(1, 3)).toBe(33);
  });

  it("returns zero when there are no checklist steps", () => {
    expect(calculateProgress(0, 0)).toBe(0);
  });
});