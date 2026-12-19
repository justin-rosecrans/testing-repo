import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeBadge from "./FakeBadge";

describe("FakeBadge", () => {
  it("renders the supplied label", () => {
    render(<FakeBadge label="New" />);

    expect(screen.getByText("New")).toBeInTheDocument();
  });
});
