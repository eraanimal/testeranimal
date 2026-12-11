import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import ProfileRecommendationPopup from "./ProfileRecommendationPopup";

afterEach(cleanup);

it("starts adoption only when Adoptarlo is chosen", () => {
  const onAdopt = vi.fn();
  const onDismiss = vi.fn();
  render(<ProfileRecommendationPopup jurorId="gabriel" onAdopt={onAdopt} onDismiss={onDismiss} />);
  fireEvent.click(screen.getByRole("button", { name: /^Adoptarlo$/ }));
  expect(onAdopt).toHaveBeenCalledTimes(1);
  expect(onDismiss).not.toHaveBeenCalled();
});

it("returns to other matches without starting adoption", () => {
  const onAdopt = vi.fn();
  const onDismiss = vi.fn();
  render(<ProfileRecommendationPopup jurorId="elena" onAdopt={onAdopt} onDismiss={onDismiss} />);
  fireEvent.click(screen.getByRole("button", { name: /^Ver mis otros match$/ }));
  expect(onDismiss).toHaveBeenCalledTimes(1);
  expect(onAdopt).not.toHaveBeenCalled();
});