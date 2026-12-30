import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import WeatherIcon from "../WeatherIcon";

vi.mock("weather-icons-react", () => {
  function createIcon(name) {
    return function MockIcon({ size, ...props }) {
      return (
        <svg data-icon={name} data-size={String(size)} {...props}>
          <title>{name}</title>
        </svg>
      );
    };
  }

  return {
    WiAlien: createIcon("alien"),
    WiCloudy: createIcon("cloudy"),
    WiDayCloudy: createIcon("day-cloudy"),
    WiDaySunny: createIcon("day-sunny"),
    WiFog: createIcon("fog"),
    WiRain: createIcon("rain"),
    WiRainMix: createIcon("rain-mix"),
    WiShowers: createIcon("showers"),
    WiSnow: createIcon("snow"),
    WiThunderstorm: createIcon("thunderstorm"),
  };
});

describe("WeatherIcon", () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  function renderIcon(props) {
    act(() => {
      root.render(<WeatherIcon {...props} />);
    });
    return container.querySelector("svg");
  }

  it.each([
    [0, "day-sunny"],
    [1, "day-cloudy"],
    [2, "day-cloudy"],
    [3, "cloudy"],
    [45, "fog"],
    [48, "fog"],
  ])("maps code %s to %s", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it.each([
    [51, "rain"],
    [53, "rain"],
    [55, "rain"],
    [61, "rain"],
    [63, "rain"],
    [65, "rain"],
  ])("maps rain code %s to rain", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it.each([
    [56, "rain-mix"],
    [57, "rain-mix"],
    [66, "rain-mix"],
    [67, "rain-mix"],
  ])("maps mixed precipitation code %s to rain-mix", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it.each([
    [71, "snow"],
    [73, "snow"],
    [75, "snow"],
    [77, "snow"],
    [85, "snow"],
    [86, "snow"],
  ])("maps snow code %s to snow", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it.each([
    [80, "showers"],
    [81, "showers"],
    [82, "showers"],
  ])("maps shower code %s to showers", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it.each([
    [95, "thunderstorm"],
    [96, "thunderstorm"],
    [99, "thunderstorm"],
  ])("maps storm code %s to thunderstorm", (code, iconName) => {
    const icon = renderIcon({ code, size: 50 });
    expect(icon.dataset.icon).toBe(iconName);
  });

  it("accepts string weather codes", () => {
    const icon = renderIcon({ code: "95", size: 200 });
    expect(icon.dataset.icon).toBe("thunderstorm");
  });

  it("passes size to the rendered icon", () => {
    const icon = renderIcon({ code: 0, size: 200 });
    expect(icon.dataset.size).toBe("200");
  });

  it("renders an alien icon for unrecognized weather codes", () => {
    const icon = renderIcon({ code: 999, size: 50 });
    expect(icon.dataset.icon).toBe("alien");
  });
});