import { act } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRoot } from "react-dom/client";
import App from "../App";

vi.mock("../components/Dashboard", () => ({
  default: () => <div data-testid="dashboard-route">Dashboard route</div>,
}));

vi.mock("../components/ForecastDetails", () => ({
  default: () => (
    <div data-testid="forecast-details-route">Forecast details route</div>
  ),
}));

vi.mock("../common/components/AppLayout", async () => {
  const { Outlet } = await import("react-router");
  return {
    default: () => (
      <>
        <h1>QuickWeather</h1>
        <Outlet />
      </>
    ),
  };
});

describe("App", () => {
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
    window.history.replaceState(null, "", "/");
  });

  function renderApp() {
    act(() => root.render(<App />));
  }

  it("redirects the root route to the dashboard", () => {
    window.history.replaceState(null, "", "/");

    renderApp();

    expect(window.location.pathname).toBe("/dashboard");
    expect(container.querySelector('[data-testid="dashboard-route"]')).not.toBeNull();
    expect(container.textContent).toContain("QuickWeather");
  });

  it("renders forecast details on its route", () => {
    window.history.replaceState(null, "", "/forecast/day");

    renderApp();

    expect(
      container.querySelector('[data-testid="forecast-details-route"]'),
    ).not.toBeNull();
    expect(container.textContent).toContain("QuickWeather");
  });
});
