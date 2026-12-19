import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeFooter from "./FakeFooter";

describe("FakeFooter", () => {
  it("renders the text in a contentinfo landmark", () => {
    render(<FakeFooter text="Example footer" />);

    expect(screen.getByRole("contentinfo")).toHaveTextContent("Example footer");
  });
});
