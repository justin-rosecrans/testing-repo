import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home", () => {
  it("return nothing", () => {
    console.log("return nothing");
  });
  // it("renders the main heading and description", () => {
  //   render(<Home />);

  //   expect(screen.getByRole("main")).toBeInTheDocument();
  //   expect(
  //     screen.getByRole("heading", { level: 1, name: "ShieldUp Testing Repo" }),
  //   ).toBeInTheDocument();
  //   expect(screen.getByText(/unit, end-to-end, and accessibility tests/i))
  //     .toBeInTheDocument();
  // });
});
