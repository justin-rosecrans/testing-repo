import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import FakeButton from "./FakeButton";

describe("FakeButton", () => {
  it("calls its handler only when enabled", () => {
    const onClick = vi.fn();
    const { rerender } = render(
      <FakeButton label="Save" onClick={onClick} disabled />,
    );
    const button = screen.getByRole("button", { name: "Save" });

    expect(button).toBeDisabled();
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();

    rerender(<FakeButton label="Save" onClick={onClick} />);
    expect(button).toBeEnabled();
    fireEvent.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
