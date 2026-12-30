import { act } from "react";
import { useTheme } from "@mui/material/styles";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes, useOutletContext } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import AppLayout from "../AppLayout";

function OutletProbe() {
  const { is24HrTime, setPageName, setWeatherTheme } = useOutletContext();
  const theme = useTheme();

  return (
    <div>
      <span data-testid="24-hour-setting">{String(is24HrTime)}</span>
      <span data-testid="background-color">
        {theme.palette.background.default}
      </span>
      <button onClick={() => setPageName("Forecast")}>Set page name</button>
      <button onClick={() => setWeatherTheme(95)}>Set rainy theme</button>
    </div>
  );
}

describe("AppLayout", () => {
  let container;
  let root;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root.render(
        <MemoryRouter initialEntries={["/dashboard"]}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route path="dashboard" element={<OutletProbe />} />
            </Route>
          </Routes>
        </MemoryRouter>,
      );
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
  });

  it("renders the app title and footer without a return button on the dashboard", () => {
    expect(container.textContent).toContain("QuickWeather");
    expect(container.textContent).toContain("© 2026 Nathan Baggs");
    expect(container.textContent).not.toContain("Return");
  });

  it("provides the time setting and page-name setter through outlet context", () => {
    const timeSetting = container.querySelector('[data-testid="24-hour-setting"]');
    expect(timeSetting.textContent).toBe("false");

    const timeSwitch = container.querySelector('input[type="checkbox"]');
    act(() => timeSwitch.click());
    expect(timeSetting.textContent).toBe("true");

    const pageNameButton = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "Set page name",
    );
    act(() => pageNameButton.click());
    expect(container.textContent).toContain("Forecast");

    const themeButton = [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "Set rainy theme",
    );
    act(() => themeButton.click());
    expect(
      container.querySelector('[data-testid="background-color"]').textContent,
    ).toBe("#001c87");
  });
});