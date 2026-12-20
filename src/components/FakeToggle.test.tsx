import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeToggle from "./FakeToggle";

describe("FakeToggle", () => {
  it("toggles its pressed state on and off", () => {
    render(<FakeToggle label="Favorite" />);

    const button = screen.getByRole("button", { name: "Favorite" });
    expect(button).toHaveAttribute("aria-pressed", "false");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "true");

    fireEvent.click(button);
    expect(button).toHaveAttribute("aria-pressed", "false");
  });

  // it("intentionally fails by expecting the toggle to start pressed", () => {
  //   render(<FakeToggle label="Favorite" />);
  //
  //   expect(screen.getByRole("button", { name: "Favorite" })).toHaveAttribute(
  //     "aria-pressed",
  //     "true",
  //   );
  // });
});
