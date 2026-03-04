import { describe, it, expect } from "vitest";
import { sort } from "./sort";

describe("sort", () => {
  describe("STANDARD", () => {
    it("routes a normal package", () => {
      expect(sort(10, 10, 10, 5)).toBe("STANDARD");
    });

    it("handles the largest non-bulky, non-heavy package exactly below thresholds", () => {
      // volume = 999,999, all dims < 150, mass < 20
      expect(sort(99.9999, 100, 100, 19)).toBe("STANDARD");
    });
  });

  describe("SPECIAL — bulky only", () => {
    it("routes a package that exceeds volume threshold", () => {
      // 100 * 100 * 100 = 1,000,000
      expect(sort(100, 100, 100, 5)).toBe("SPECIAL");
    });

    it("routes a package with one oversized dimension (width)", () => {
      expect(sort(150, 1, 1, 5)).toBe("SPECIAL");
    });

    it("routes a package with one oversized dimension (height)", () => {
      expect(sort(1, 150, 1, 5)).toBe("SPECIAL");
    });

    it("routes a package with one oversized dimension (length)", () => {
      expect(sort(1, 1, 150, 5)).toBe("SPECIAL");
    });
  });

  describe("SPECIAL — heavy only", () => {
    it("routes a package that meets the mass threshold exactly", () => {
      expect(sort(10, 10, 10, 20)).toBe("SPECIAL");
    });

    it("routes a package well over the mass threshold", () => {
      expect(sort(10, 10, 10, 100)).toBe("SPECIAL");
    });
  });

  describe("REJECTED — both bulky and heavy", () => {
    it("rejects a package that is both bulky by volume and heavy", () => {
      expect(sort(100, 100, 100, 20)).toBe("REJECTED");
    });

    it("rejects a package that is both bulky by dimension and heavy", () => {
      expect(sort(150, 10, 10, 25)).toBe("REJECTED");
    });

    it("rejects a massive package", () => {
      expect(sort(200, 200, 200, 50)).toBe("REJECTED");
    });
  });

  describe("boundary conditions", () => {
    it("volume exactly at threshold is bulky", () => {
      // 100 * 100 * 100 = exactly 1,000,000
      expect(sort(100, 100, 100, 5)).toBe("SPECIAL");
    });

    it("volume one unit under threshold is not bulky", () => {
      expect(sort(99, 100, 100, 5)).toBe("STANDARD"); // 990,000
    });

    it("dimension exactly at 150 is bulky", () => {
      expect(sort(150, 1, 1, 1)).toBe("SPECIAL");
    });

    it("dimension at 149 is not bulky by dimension alone", () => {
      expect(sort(149, 1, 1, 1)).toBe("STANDARD");
    });

    it("mass exactly at 20 is heavy", () => {
      expect(sort(1, 1, 1, 20)).toBe("SPECIAL");
    });

    it("mass at 19 is not heavy", () => {
      expect(sort(1, 1, 1, 19)).toBe("STANDARD");
    });
  });
});
