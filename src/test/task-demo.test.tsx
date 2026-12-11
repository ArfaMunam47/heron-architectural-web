import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { TaskDemo } from "@/components/site/TaskDemo";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Simulated model workflow", () => {
  it("requires approval and never calls a live model service", async () => {
    const request = vi.spyOn(globalThis, "fetch");
    render(<TaskDemo />);
    fireEvent.click(screen.getByRole("button", { name: /Run sample task/ }));
    expect(
      screen.queryByRole("button", { name: /Approve sample changes/ }),
    ).not.toBeInTheDocument();
    const approve = await screen.findByRole(
      "button",
      { name: /Approve sample changes/ },
      { timeout: 3000 },
    );
    expect(screen.getByText("Awaiting decision")).toBeInTheDocument();
    fireEvent.click(approve);
    expect(screen.getByRole("status")).toHaveTextContent("Approved in demo");
    expect(screen.getByText(/Your model is unchanged/)).toBeInTheDocument();
    expect(request).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: /Reset demonstration/ }));
    expect(screen.getByRole("button", { name: /Run sample task/ })).toBeEnabled();
    expect(screen.getByRole("combobox")).toBeEnabled();
  });

  it("updates the highlighted plan and complete proposal when another task is selected", () => {
    render(<TaskDemo />);
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "rooms" } });

    expect(screen.getByRole("img", { name: /sample floor plan/i })).toHaveAttribute(
      "data-selected-task",
      "rooms",
    );
    expect(screen.getByText("L02-STU-01")).toBeInTheDocument();
    expect(screen.getByText("L02-MTG-01")).toBeInTheDocument();
    expect(screen.getByText("Example proposal / Preview")).toBeInTheDocument();
  });

  it("lets a reviewer keep the original instead of approving the sample proposal", async () => {
    render(<TaskDemo />);
    fireEvent.click(screen.getByRole("button", { name: /Run sample task/ }));
    fireEvent.click(
      await screen.findByRole("button", { name: /Keep original/ }, { timeout: 3000 }),
    );

    expect(screen.getByRole("status")).toHaveTextContent("Original kept");
    expect(screen.getByText("Original retained")).toBeInTheDocument();
    expect(screen.getByText(/No changes were applied/)).toBeInTheDocument();
  });
});
