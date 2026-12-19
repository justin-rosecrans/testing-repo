import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeList from "./FakeList";

describe("FakeList", () => {
  it("renders each item in order and handles an empty list", () => {
    const { rerender } = render(
      <FakeList
        items={[
          { id: "first", label: "First" },
          { id: "second", label: "Second" },
        ]}
      />,
    );

    const list = screen.getByRole("list");
    expect(within(list).getAllByRole("listitem").map((item) => item.textContent))
      .toEqual(["First", "Second"]);

    rerender(<FakeList items={[]} />);
    expect(within(list).queryByRole("listitem")).not.toBeInTheDocument();
  });
});
