import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
} from "vitest";
import { createRoot } from "react-dom/client";
import {
  MemoryRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import FiveDayForecast from "../FiveDayForecast";

const forecast = {
  unit: "°C",
  days: ["2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03"],
  highs: [8, 7, 6, 5, 4],
  lows: [2, 1, 0, -1, -2],
  conditions: [0, 1, 2, 3, 61],
  rainChances: [0, 10, 20, 30, 40],
  sunsets: ["17:00", "17:01", "17:02", "17:03", "17:04"],
  sunrises: ["07:00", "07:01", "07:02", "07:03", "07:04"],
  isLoading: false,
};

function LocationCapture() {
  const location = useLocation();
  return (
    <output id="forecast-location">
      {JSON.stringify({ pathname: location.pathname, state: location.state })}
    </output>
  );
}

describe("FiveDayForecast", () => {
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

  function renderForecast(props) {
    act(() => {
      root.render(
        <ThemeProvider theme={createTheme()}>
          <MemoryRouter>
            <Routes>
              <Route
                path="/"
                element={<FiveDayForecast {...props} />}
              />
              <Route path="/forecast/day" element={<LocationCapture />} />
            </Routes>
          </MemoryRouter>
        </ThemeProvider>,
      );
    });
  }

  it("renders a loading skeleton while the forecast is loading", () => {
    renderForecast({ ...forecast, isLoading: true });

    expect(container.querySelector(".MuiSkeleton-root")).not.toBeNull();
    expect(container.querySelector("#forecast-card")).toBeNull();
  });

  it.each(["unit", "days", "highs", "lows", "rainChances", "conditions"])(
    "renders nothing when %s is missing",
    (missingProp) => {
      const props = { ...forecast };
      delete props[missingProp];

      renderForecast(props);

      expect(container.firstChild).toBeNull();
    },
  );

  it("renders each day's date, conditions, temperatures, and precipitation", () => {
    renderForecast(forecast);

    expect(container.textContent).toContain("5 Day Forecast");
    expect(container.textContent).toContain("Wed");
    expect(container.textContent).toContain("Thu");
    expect(container.textContent).toContain("Fri");
    expect(container.textContent).toContain("Sat");
    expect(container.textContent).toContain("Sun");
    expect(container.textContent).toContain("High: 8°C");
    expect(container.textContent).toContain("Low: -2°C");
    expect(container.textContent).toContain("Precipitation: 40%");
    expect(container.querySelectorAll('[id^="weather-card-day-"]')).toHaveLength(5);
    expect(container.querySelectorAll("svg")).toHaveLength(5);
  });

  it("navigates to the selected day's forecast with its weather details", () => {
    renderForecast(forecast);
    const selectedDay = container.querySelector("#weather-card-day-2 button");

    act(() => selectedDay.click());

    const location = JSON.parse(
      container.querySelector("#forecast-location").textContent,
    );
    expect(location.pathname).toBe("/forecast/day");
    expect(location.state).toEqual({
      unit: "°C",
      day: "2027-01-01",
      condition: 2,
      high: 6,
      low: 0,
      sunset: "17:02",
      sunrise: "07:02",
    });
  });
});