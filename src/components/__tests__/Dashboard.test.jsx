import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import useApi from "../../services/useAPI";
import Dashboard from "../Dashboard";

vi.mock("../../services/useAPI", () => ({
  default: vi.fn(),
}));

vi.mock("../WeatherCards/TempCard", () => ({
  default: (props) => (
    <output data-testid="temperature-card">{JSON.stringify(props)}</output>
  ),
}));

vi.mock("../WeatherCards/CurrentConditionCard", () => ({
  default: (props) => (
    <output data-testid="condition-card">{JSON.stringify(props)}</output>
  ),
}));

vi.mock("../WeatherCards/FiveDayForecast", () => ({
  default: (props) => (
    <output data-testid="forecast-card">{JSON.stringify(props)}</output>
  ),
}));

vi.mock("../WeatherCards/WindCard", () => ({
  default: (props) => (
    <output data-testid="wind-card">{JSON.stringify(props)}</output>
  ),
}));

function LocationCapture() {
  const location = useLocation();
  return <output data-testid="location-search">{location.search}</output>;
}

describe("Dashboard", () => {
  let container;
  let root;
  let cityApi;
  let weatherApi;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    cityApi = { response: null, runApi: vi.fn() };
    weatherApi = { response: null, isLoading: false, runApi: vi.fn() };
    useApi.mockImplementation((api) =>
      api === "city" ? cityApi : weatherApi,
    );
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.restoreAllMocks();
  });

  function renderDashboard(search = "") {
    const context = {
      setWeatherTheme: vi.fn(),
      setPageName: vi.fn(),
    };

    function render() {
      return (
        <ThemeProvider theme={createTheme()}>
          <MemoryRouter initialEntries={[`/dashboard${search}`]}>
            <Routes>
              <Route
                path="/dashboard"
                element={<Outlet context={context} />}
              >
                <Route index element={<Dashboard />} />
              </Route>
            </Routes>
            <LocationCapture />
          </MemoryRouter>
        </ThemeProvider>
      );
    }

    act(() => root.render(render()));
    return {
      context,
      rerender: () => act(() => root.render(render())),
    };
  }

  function readCard(testId) {
    return JSON.parse(
      container.querySelector(`[data-testid="${testId}"]`).textContent,
    );
  }

  it("sets the dashboard page title and keeps weather submission disabled initially", () => {
    const { context } = renderDashboard();

    expect(context.setPageName).toHaveBeenCalledWith("Weather Dashboard");
    expect(cityApi.runApi).not.toHaveBeenCalled();
    const submitButton = [...container.querySelectorAll("button")].find(
      (button) => button.textContent.includes("Get Weather"),
    );
    expect(submitButton.disabled).toBe(true);
  });

  it("loads a city from the URL and passes the resulting weather data to its cards", () => {
    const { context, rerender } = renderDashboard("?city=Boston&units=imp");

    expect(cityApi.runApi).toHaveBeenCalledWith({
      name: "Boston",
      count: 1,
      language: "en",
      format: "json",
    });

    cityApi.response = {
      results: [
        {
          id: 123,
          name: "Boston",
          admin1: "Massachusetts",
          country: "United States",
          latitude: 42.36,
          longitude: -71.06,
        },
      ],
    };
    rerender();

    expect(weatherApi.runApi).toHaveBeenCalledWith(
      expect.objectContaining({
        latitude: 42.36,
        longitude: -71.06,
        temperature_unit: "fahrenheit",
        precipitation_unit: "inch",
        wind_speed_unit: "mph",
        forecast_days: 6,
        timezone: "auto",
      }),
    );
    expect(
      new URLSearchParams(
        container.querySelector('[data-testid="location-search"]').textContent,
      ).get("city"),
    ).toBe("Boston, Massachusetts, United States");

    weatherApi.response = {
      current: {
        temperature_2m: 70,
        weather_code: 3,
        wind_speed_10m: 6,
        wind_direction_10m: 180,
      },
      hourly_units: {
        temperature_2m: "°F",
        wind_speed_10m: "mph",
      },
      daily_units: { temperature_2m_max: "°F" },
      daily: {
        time: [
          "2026-12-30",
          "2026-12-31",
          "2027-01-01",
          "2027-01-02",
          "2027-01-03",
          "2027-01-04",
        ],
        temperature_2m_max: [40, 41, 42, 43, 44, 45],
        temperature_2m_min: [20, 21, 22, 23, 24, 25],
        precipitation_probability_max: [0, 10, 20, 30, 40, 50],
        weather_code: [0, 1, 2, 3, 61, 95],
        sunset: ["17:00", "17:01", "17:02", "17:03", "17:04", "17:05"],
        sunrise: ["07:00", "07:01", "07:02", "07:03", "07:04", "07:05"],
      },
    };
    rerender();

    expect(context.setWeatherTheme).toHaveBeenCalledWith(3);
    expect(readCard("temperature-card")).toEqual({
      isLoading: false,
      unit: "°F",
      current: 70,
      low: 20,
      high: 40,
    });
    expect(readCard("condition-card")).toEqual({
      code: 3,
      isLoading: false,
    });
    expect(readCard("wind-card")).toEqual({
      unit: "mph",
      speed: 6,
      direction: 180,
      isLoading: false,
    });
    expect(readCard("forecast-card")).toEqual({
      days: [
        "2026-12-31",
        "2027-01-01",
        "2027-01-02",
        "2027-01-03",
        "2027-01-04",
      ],
      highs: [41, 42, 43, 44, 45],
      lows: [21, 22, 23, 24, 25],
      rainChances: [10, 20, 30, 40, 50],
      unit: "°F",
      conditions: [1, 2, 3, 61, 95],
      isLoading: false,
      sunsets: ["17:01", "17:02", "17:03", "17:04", "17:05"],
      sunrises: ["07:01", "07:02", "07:03", "07:04", "07:05"],
    });
  });
});
