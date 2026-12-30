import { StrictMode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { createRootMock, renderMock } = vi.hoisted(() => {
  const render = vi.fn();
  const createRoot = vi.fn(() => ({ render }));
  return { createRootMock: createRoot, renderMock: render };
});

vi.mock("react-dom/client", () => ({
  createRoot: createRootMock,
}));

vi.mock("../App.jsx", () => ({
  default: vi.fn(() => null),
}));

import App from "../App.jsx";

describe("main entry point", () => {
  let rootElement;

  beforeEach(() => {
    createRootMock.mockClear();
    renderMock.mockClear();
    rootElement = document.createElement("div");
    rootElement.id = "root";
    document.body.appendChild(rootElement);
  });

  afterEach(() => {
    rootElement.remove();
  });

  it("mounts App into the root element inside React StrictMode", async () => {
    await import("../main.jsx");

    expect(createRootMock).toHaveBeenCalledOnce();
    expect(createRootMock).toHaveBeenCalledWith(rootElement);
    expect(renderMock).toHaveBeenCalledOnce();

    const renderedTree = renderMock.mock.calls[0][0];
    expect(renderedTree.type).toBe(StrictMode);
    expect(renderedTree.props.children.type).toBe(App);
  });
});
