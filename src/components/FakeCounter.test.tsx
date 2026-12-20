import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeCounter from "./FakeCounter";

describe("FakeCounter", () => {
  it("starts at zero and updates when either button is clicked", () => {
    render(<FakeCounter />);

    const count = screen.getByRole("status", { name: "Count" });
    expect(count).toHaveTextContent("0");

    fireEvent.click(screen.getByRole("button", { name: "Increase" }));
    fireEvent.click(screen.getByRole("button", { name: "Increase" }));
    expect(count).toHaveTextContent("2");

    fireEvent.click(screen.getByRole("button", { name: "Decrease" }));
    expect(count).toHaveTextContent("1");
  });

  // it("intentionally fails by expecting the counter to start at one", () => {
  //   render(<FakeCounter />);
  //
  //   expect(screen.getByRole("status", { name: "Count" })).toHaveTextContent("1");
  // });
});
