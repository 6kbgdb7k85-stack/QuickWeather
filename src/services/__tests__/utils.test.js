import { describe, expect, it } from "vitest";
import { clearTheme, cloudyTheme, rainyTheme } from "../../assets/themes";
import { formatTime, getTheme } from "../utils";

describe("getTheme", () => {
  it.each([
    [0, clearTheme],
    [1, clearTheme],
    ["1", clearTheme],
    [2, cloudyTheme],
    [3, cloudyTheme],
    [45, cloudyTheme],
    [48, cloudyTheme],
    [71, cloudyTheme],
    [73, cloudyTheme],
    [75, cloudyTheme],
    [77, cloudyTheme],
    [85, cloudyTheme],
    [86, cloudyTheme],
    [51, rainyTheme],
    [53, rainyTheme],
    [55, rainyTheme],
    [56, rainyTheme],
    [57, rainyTheme],
    [61, rainyTheme],
    [63, rainyTheme],
    [65, rainyTheme],
    [66, rainyTheme],
    [67, rainyTheme],
    [80, rainyTheme],
    [81, rainyTheme],
    [82, rainyTheme],
    [95, rainyTheme],
    [96, rainyTheme],
    [99, rainyTheme],
  ])("maps weather code %s to its theme", (code, theme) => {
    expect(getTheme(code)).toBe(theme);
  });

  it.each([999, "unknown"])(
    "uses the clear theme for unrecognized code %s",
    (code) => {
      expect(getTheme(code)).toBe(clearTheme);
    },
  );
});

describe("formatTime", () => {
  it.each([
    [6, 5, false, "06:05 AM"],
    [18, 5, false, "06:05 PM"],
    [6, 5, true, "06:05 "],
    [18, 5, true, "18:05 "],
  ])(
    "formats hour %s and minute %s in %s-hour mode",
    (hours, minutes, is24Hour, expected) => {
      const time = new Date(2026, 0, 1, hours, minutes);

      expect(formatTime(time, is24Hour)).toBe(expected);
    },
  );
});
