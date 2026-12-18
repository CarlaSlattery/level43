import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the deadlift practice heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", { level: 2, name: "Deadlift" }),
    ).toBeInTheDocument();
  });

  it("updates the medal result when the final set reaches eight reps", () => {
    const { container } = render(<App />);
    const view = within(container);

    fireEvent.change(
      view.getByRole("spinbutton", { name: "Adjust the final set" }),
      { target: { value: "8" } },
    );

    expect(view.getByText("Bronze and Silver earned")).toBeInTheDocument();
  });
});
