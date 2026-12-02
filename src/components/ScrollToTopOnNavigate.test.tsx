import { cleanup, render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import ScrollToTopOnNavigate from "./ScrollToTopOnNavigate";

describe("scroll navigation with email callback hashes", () => {
  beforeEach(() => {
    vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it.each([
    "/reset-password#error=access_denied&error_code=otp_expired",
    "/login#error=access_denied&error_code=otp_expired",
    "/reset-password#access_token=example&refresh_token=example&type=recovery",
    "/login#access_token=example&refresh_token=example&type=signup",
    "/reset-password#%invalid",
  ])("does not crash or modify callback data at %s", (url) => {
    const lookup = vi.spyOn(document, "querySelector");
    expect(() => render(
      <MemoryRouter initialEntries={[url]}>
        <ScrollToTopOnNavigate />
      </MemoryRouter>,
    )).not.toThrow();
    expect(lookup).not.toHaveBeenCalled();
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, left: 0, behavior: "auto" });
  });

  it("still scrolls to an existing encoded element ID", () => {
    const anchor = document.createElement("div");
    anchor.id = "section:reading";
    anchor.scrollIntoView = vi.fn();
    document.body.append(anchor);
    render(
      <MemoryRouter initialEntries={["/courses#section%3Areading"]}>
        <ScrollToTopOnNavigate />
      </MemoryRouter>,
    );
    expect(anchor.scrollIntoView).toHaveBeenCalledWith({ behavior: "auto", block: "start" });
    expect(window.scrollTo).not.toHaveBeenCalled();
    anchor.remove();
  });
});