import { describe, expect, it } from "vitest";
import { calculateProgress, nextSprintStage, sprintStages } from "@/lib/workbench-data";

describe("field checklist progress", () => {
  it("rounds completion to the nearest whole percent", () => {
    expect(calculateProgress(2, 5)).toBe(40);
    expect(calculateProgress(1, 3)).toBe(33);
  });

  it("returns zero when there are no checklist steps", () => {
    expect(calculateProgress(0, 0)).toBe(0);
  });
});

describe("sprint stage transitions", () => {
  it("moves through each stage in order", () => {
    for (let index = 0; index < sprintStages.length - 1; index++) {
      expect(nextSprintStage(sprintStages[index])).toBe(sprintStages[index + 1]);
    }
  });

  it("does not move beyond the deployed stage", () => {
    expect(nextSprintStage("Deployed / Measuring")).toBe("Deployed / Measuring");
  });
});
