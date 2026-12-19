import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeHeading from "./FakeHeading";

describe("FakeHeading", () => {
  it("renders the requested heading level and defaults to level two", () => {
    const { rerender } = render(<FakeHeading text="Example heading" />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Example heading" }),
    ).toBeInTheDocument();

    rerender(<FakeHeading text="Example heading" level={3} />);
    expect(
      screen.getByRole("heading", { level: 3, name: "Example heading" }),
    ).toBeInTheDocument();
  });
});
