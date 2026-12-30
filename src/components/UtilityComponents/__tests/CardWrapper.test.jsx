import { act } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { createRoot } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import CardWrapper from "../CardWrapper";

describe("CardWrapper", () => {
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

  function renderCard(props = {}, children = <span>Card content</span>) {
    const theme = createTheme({
      palette: {
        background: {
          paper: "#123456",
        },
      },
    });

    act(() => {
      root.render(
        <ThemeProvider theme={theme}>
          <CardWrapper {...props}>{children}</CardWrapper>
        </ThemeProvider>,
      );
    });
  }

  it("renders children in an elevation card by default", () => {
    renderCard();

    const card = container.querySelector(".MuiCard-root");
    expect(card).not.toBeNull();
    expect(card.classList.contains("MuiPaper-elevation")).toBe(true);
    expect(card.textContent).toBe("Card content");
  });

  it("renders with the requested card variant", () => {
    renderCard({ variant: "outlined" });

    const card = container.querySelector(".MuiCard-root");
    expect(card.classList.contains("MuiPaper-outlined")).toBe(true);
  });

  it("applies theme contrast text and custom sx styles", () => {
    renderCard({
      sx: {
        height: "100px",
        textAlign: "center",
      },
    });

    const card = container.querySelector(".MuiCard-root");
    const styles = getComputedStyle(card);
    expect(styles.color).toBe("rgb(255, 255, 255)");
    expect(styles.height).toBe("100px");
    expect(styles.textAlign).toBe("center");
  });

  it("forwards card props to the underlying MUI Card", () => {
    renderCard({
      id: "weather-card",
      "data-testid": "weather-card",
    });

    const card = container.querySelector('[data-testid="weather-card"]');
    expect(card).not.toBeNull();
    expect(card.id).toBe("weather-card");
  });
});