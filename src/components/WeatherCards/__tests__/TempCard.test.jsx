import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createRoot } from "react-dom/client";
import TempCard from "../TempCard";

describe("TempCard", () => {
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
          <TempCard {...props} />
        </ThemeProvider>,
      );
    });
  }

  it("renders a loading skeleton before checking temperature data", () => {
    renderCard({ isLoading: true });

    expect(container.querySelectorAll(".MuiSkeleton-root")).toHaveLength(3);
    expect(container.querySelector("#temp-card")).toBeNull();
  });

  it.each([
    ["no temperature values", { unit: "°C" }],
    ["a missing unit", { current: 20, high: 25, low: 15 }],
  ])("renders nothing with %s", (_description, props) => {
    renderCard(props);

    expect(container.firstChild).toBeNull();
  });

  it("shows rounded current, low, and high temperatures with their unit", () => {
    renderCard({
      current: 20.6,
      high: 26.4,
      low: 14.5,
      unit: "°C",
    });

    expect(container.textContent).toContain("Temperatures");
    expect(container.textContent).toContain("Current:");
    expect(container.textContent).toContain("21°C");
    expect(container.textContent).toContain("Low:");
    expect(container.textContent).toContain("15°C");
    expect(container.textContent).toContain("High:");
    expect(container.querySelector("#temp-high").textContent).toBe("26°C");
  });

  it("shows the current temperature without incomplete high/low values", () => {
    renderCard({ current: 72, high: 80, unit: "°F" });

    expect(container.textContent).toContain("72°F");
    expect(container.textContent).not.toContain("Low:");
    expect(container.textContent).not.toContain("High:");
  });

  it.each([
    ["°C", 22],
    ["°F", 72],
  ])("uses the middle gradient color at the comfortable %s temperature", (unit, temp) => {
    renderCard({ current: temp, unit });

    const currentTemperature = [...container.querySelectorAll("h6")].find(
      (element) => element.textContent === `${temp}${unit}`,
    );
    expect(currentTemperature.style.color).toBe("rgb(34, 197, 94)");
  });
});
