import "@testing-library/jest-dom/vitest";
import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import App from "../App.jsx";

afterEach(cleanup);

async function completePersonalInformation(user) {
  await user.type(screen.getByLabelText("Name"), "Stephen King");
  await user.type(
    screen.getByLabelText("Email Address"),
    "stephen.king@example.com",
  );
  await user.type(screen.getByLabelText("Phone Number"), "+1 234 567 890");
  await user.click(screen.getByRole("button", { name: "Next Step" }));
}

describe("subscription wizard", () => {
  it("validates personal information and focuses the first invalid field", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Next Step" }));

    expect(screen.getAllByRole("alert")).toHaveLength(3);
    expect(screen.getByLabelText("Name")).toHaveFocus();
    expect(screen.getByLabelText("Name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("updates yearly pricing and derives the selected subscription total", async () => {
    const user = userEvent.setup();
    render(<App />);

    await completePersonalInformation(user);

    expect(screen.getByRole("heading", { name: "Select your plan" })).toHaveFocus();

    await user.click(screen.getByRole("radio", { name: /Advanced/ }));
    const billingSwitch = screen.getByRole("switch", {
      name: "Monthly Yearly",
    });
    await user.click(billingSwitch);

    expect(billingSwitch).toHaveAttribute("aria-checked", "true");
    expect(screen.getByText("$120/yr")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Next Step" }));
    await user.click(screen.getByRole("button", { name: "Next Step" }));

    expect(screen.getByText("+$150/yr")).toBeInTheDocument();
  });

  it("preserves navigation context through confirmation", async () => {
    const user = userEvent.setup();
    render(<App />);

    await completePersonalInformation(user);
    await user.click(screen.getByRole("button", { name: "Next Step" }));
    await user.click(screen.getByRole("button", { name: "Next Step" }));
    await user.click(screen.getByRole("button", { name: "Confirm" }));

    expect(screen.getByRole("heading", { name: "Thank you!" })).toHaveFocus();
    expect(
      screen.getByText(/Thanks for confirming your subscription/),
    ).toBeInTheDocument();
  });
});
