import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createRoot } from "react-dom/client";
import SunriseSunsetCard from "../SunriseSunsetCard";

describe("SunriseSunsetCard", () => {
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

  function renderCard(is24HrTime) {
    act(() => {
      root.render(
        <ThemeProvider theme={createTheme()}>
          <SunriseSunsetCard
            sunrise={new Date(2026, 11, 30, 6, 5)}
            sunset={new Date(2026, 11, 30, 18, 45)}
            is24HrTime={is24HrTime}
          />
        </ThemeProvider>,
      );
    });
  }

  it("shows sunrise and sunset times in 12-hour format", () => {
    renderCard(false);

    expect(container.textContent).toContain("Sunrise and Sunset");
    expect(container.textContent).toContain("06:05 AM");
    expect(container.textContent).toContain("06:45 PM");
    expect(container.querySelectorAll("svg")).toHaveLength(2);
  });

  it("shows sunrise and sunset times in 24-hour format", () => {
    renderCard(true);

    expect(container.textContent).toContain("Sunrise and Sunset");
    expect(container.textContent).toContain("06:05");
    expect(container.textContent).toContain("18:45");
    expect(container.querySelectorAll("svg")).toHaveLength(2);
  });
});
