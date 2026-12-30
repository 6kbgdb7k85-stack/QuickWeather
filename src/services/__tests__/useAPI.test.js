import { act, createElement } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createRoot } from "react-dom/client";
import { apiUrls } from "../../common/constants";
import useApi from "../useAPI";

describe("useApi", () => {
  let container;
  let root;
  let apiResult;

  beforeEach(() => {
    container = document.createElement("div");
    document.body.appendChild(container);
    root = createRoot(container);
    apiResult = null;
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  function renderHook(apiName) {
    function HookProbe() {
      apiResult = useApi(apiName);
      return null;
    }

    act(() => root.render(createElement(HookProbe)));
  }

  it("starts without a response or an active request", () => {
    renderHook("city");

    expect(apiResult).toEqual({
      isLoading: false,
      response: null,
      runApi: expect.any(Function),
    });
  });

  it.each([
    [
      "city",
      { name: "Boston", count: 1, language: "en", format: "json" },
      `${apiUrls.city}&name=Boston&count=1&language=en&format=json`,
    ],
    [
      "currentWeather",
      { latitude: 42.36, longitude: -71.06, forecast_days: 6 },
      `${apiUrls.currentWeather}&latitude=42.36&longitude=-71.06&forecast_days=6`,
    ],
  ])(
    "requests the %s endpoint and stores its JSON response",
    async (apiName, params, expectedUrl) => {
      const responseData = { results: [{ name: "Boston" }] };
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: vi.fn().mockResolvedValue(responseData),
      });
      vi.stubGlobal("fetch", fetchMock);
      renderHook(apiName);

      await act(async () => {
        apiResult.runApi(params);
        await new Promise((resolve) => setTimeout(resolve, 0));
      });

      expect(fetchMock).toHaveBeenCalledWith(expectedUrl);
      expect(apiResult.isLoading).toBe(false);
      expect(apiResult.response).toEqual(responseData);
    },
  );

  it("sets loading while a request is pending and clears it for an HTTP error", async () => {
    let resolveFetch;
    const fetchMock = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveFetch = resolve;
        }),
    );
    vi.stubGlobal("fetch", fetchMock);
    const warning = vi.spyOn(console, "warn").mockImplementation(() => {});
    renderHook("city");

    act(() => apiResult.runApi({ name: "Boston" }));
    expect(apiResult.isLoading).toBe(true);

    await act(async () => {
      resolveFetch({ ok: false });
      await new Promise((resolve) => setTimeout(resolve, 0));
    });

    expect(apiResult.isLoading).toBe(false);
    expect(apiResult.response).toBeNull();
    expect(warning).toHaveBeenCalledWith(
      expect.objectContaining({ message: "API Error" }),
    );
  });
});
