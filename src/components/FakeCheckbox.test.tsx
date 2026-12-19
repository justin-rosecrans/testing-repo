import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import FakeCheckbox from "./FakeCheckbox";

describe("FakeCheckbox", () => {
  it("reports changes and reflects the supplied checked value", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <FakeCheckbox label="Subscribe" checked={false} onChange={onChange} />,
    );
    const checkbox = screen.getByRole("checkbox", { name: "Subscribe" });

    expect(checkbox).not.toBeChecked();
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenLastCalledWith(true);

    rerender(
      <FakeCheckbox label="Subscribe" checked={true} onChange={onChange} />,
    );
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });
});
