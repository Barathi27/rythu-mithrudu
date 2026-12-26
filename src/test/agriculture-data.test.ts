import { describe, expect, it } from "vitest";

import { SUPPORTED_CROPS } from "@/lib/agriculture-data";

describe("supported agriculture crops", () => {
  it("includes only the three crops in the MVP scope", () => {
    expect(SUPPORTED_CROPS.map((crop) => crop.code)).toEqual(["paddy", "chilli", "tomato"]);
  });
});