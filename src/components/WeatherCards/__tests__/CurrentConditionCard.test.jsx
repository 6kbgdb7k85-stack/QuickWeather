import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { createRoot } from "react-dom/client";
import CurrentConditionCard from "../CurrentConditionCard";

describe("CurrentConditionCard", () => {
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
          <CurrentConditionCard {...props} />
        </ThemeProvider>,
      );
    });
  }

  it("renders a loading skeleton before checking the weather code", () => {
    renderCard({ code: "invalid", isLoading: true });

    expect(container.querySelector(".MuiSkeleton-root")).not.toBeNull();
    expect(container.textContent).toBe("");
  });

  it("renders nothing when the weather code is invalid", () => {
    renderCard({ code: "invalid", isLoading: false });

    expect(container.firstChild).toBeNull();
  });

  it("shows current conditions, the mapped description, and an icon", () => {
    renderCard({ code: 0, isLoading: false });

    expect(container.textContent).toContain("Current Conditions");
    expect(container.textContent).toContain("Clear");
    expect(container.querySelector("svg")).not.toBeNull();
  });

  it("uses the forecast heading when showing expected conditions", () => {
    renderCard({ code: 3, isLoading: false, isForecast: true });

    expect(container.textContent).toContain("Expected Conditions");
    expect(container.textContent).toContain("Overcast");
    expect(container.textContent).not.toContain("Current Conditions");
  });

  it("shows a fallback description for an unmapped numeric code", () => {
    renderCard({ code: 999, isLoading: false });

    expect(container.textContent).toContain("Unknown weather code 999");
    expect(container.querySelector("svg")).not.toBeNull();
  });
});