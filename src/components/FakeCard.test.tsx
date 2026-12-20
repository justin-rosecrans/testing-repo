import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import FakeCard from "./FakeCard";

describe("FakeCard", () => {
  it("return nothing", () => {
    console.log("return nothing");
  });
  // it("groups its title and children in an article", () => {
  //   render(
  //     <FakeCard title="Example card">
  //       <p>Card content</p>
  //     </FakeCard>,
  //   );

  //   const card = screen.getByRole("article");
  //   expect(
  //     within(card).getByRole("heading", { level: 2, name: "Example card" }),
  //   ).toBeInTheDocument();
  //   expect(within(card).getByText("Card content")).toBeInTheDocument();
  // });
});
