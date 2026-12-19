import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeNotice from "./FakeNotice";

describe("FakeNotice", () => {
  it("announces its message as an alert", () => {
    render(<FakeNotice message="Something happened" />);

    expect(screen.getByRole("alert")).toHaveTextContent("Something happened");
  });
});
