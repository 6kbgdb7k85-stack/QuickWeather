import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRoot } from "react-dom/client";
import WindCard from "../WindCard";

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
    WiDirectionDown: createIcon("down"),
    WiDirectionDownLeft: createIcon("down-left"),
    WiDirectionDownRight: createIcon("down-right"),
    WiDirectionLeft: createIcon("left"),
    WiDirectionRight: createIcon("right"),
    WiDirectionUp: createIcon("up"),
    WiDirectionUpLeft: createIcon("up-left"),
    WiDirectionUpRight: createIcon("up-right"),
  };
});

describe("WindCard", () => {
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

  function renderCard(props) {
    act(() => {
      root.render(
        <ThemeProvider theme={createTheme()}>
          <WindCard {...props} />
        </ThemeProvider>,
      );
    });
  }

  it("renders a loading skeleton before checking wind data", () => {
    renderCard({ isLoading: true });

    expect(container.querySelectorAll(".MuiSkeleton-root")).toHaveLength(2);
    expect(container.querySelector("#wind-card")).toBeNull();
  });

  it.each([
    ["speed", { direction: 90, unit: "km/h" }],
    ["direction", { speed: 12, unit: "km/h" }],
    ["unit", { speed: 12, direction: 90 }],
  ])("renders nothing when %s is missing", (_missingValue, props) => {
    renderCard(props);

    expect(container.firstChild).toBeNull();
  });

  it("shows the wind speed and unit", () => {
    renderCard({ speed: 12.5, direction: 90, unit: "km/h" });

    expect(container.textContent).toContain("Wind Speed");
    expect(container.querySelector("#wind-speed").textContent).toBe(
      "12.5 km/h",
    );
  });

  it.each([
    [360, "down"],
    [45, "down-left"],
    [90, "left"],
    [135, "up-left"],
    [180, "up"],
    [225, "up-right"],
    [270, "right"],
    [315, "down-right"],
  ])("maps wind direction %s to the %s icon", (direction, expectedIcon) => {
    renderCard({ speed: 12, direction, unit: "km/h" });

    const icon = container.querySelector("svg");
    expect(icon.dataset.icon).toBe(expectedIcon);
    expect(icon.dataset.size).toBe("150");
  });
});
