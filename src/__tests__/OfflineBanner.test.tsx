
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

import OfflineBanner from "../components/OfflineBanner/OfflineBanner";

describe("OfflineBanner Component", () => {

  const defaultProps = {
    status: "offline" as const,
    retryStatus: "idle" as const,
    title: "Connection lost",
    message: "Please check your internet connection.",
    successMessage: "Connection restored successfully.",
    errorMessage: "Unable to reconnect.",
    onRetry: vi.fn(),
  };

  it("renders the offline banner correctly", () => {
    render(<OfflineBanner {...defaultProps} />);

    expect(
      screen.getByText("Connection lost")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Please check your internet connection.")
    ).toBeInTheDocument();
  });

  it("displays the retry button when offline", () => {
    render(<OfflineBanner {...defaultProps} />);

    expect(
      screen.getByRole("button", { name: "Retry" })
    ).toBeInTheDocument();
  });

  it("calls onRetry when the retry button is clicked", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();

    render(
      <OfflineBanner
        {...defaultProps}
        onRetry={onRetry}
      />
    );

    await user.click(
      screen.getByRole("button", { name: "Retry" })
    );

    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  it("displays the loading state during retry", () => {
    render(
      <OfflineBanner
        {...defaultProps}
        retryStatus="loading"
      />
    );

    expect(
      screen.getByText("Checking connection...")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Retrying..." })
    ).toBeDisabled();
  });

  it("displays the error state after a failed retry", () => {
    render(
      <OfflineBanner
        {...defaultProps}
        retryStatus="error"
      />
    );

    expect(
      screen.getByText("Reconnection failed")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Unable to reconnect.")
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Try again" })
    ).toBeInTheDocument();
  });

  it("displays the success state after reconnection", () => {
    render(
      <OfflineBanner
        {...defaultProps}
        status="online"
        retryStatus="success"
      />
    );

    expect(
      screen.getByText("Connection restored")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Connection restored successfully.")
    ).toBeInTheDocument();
  });

  it("does not display a banner when online and idle", () => {
    const { container } = render(
      <OfflineBanner
        {...defaultProps}
        status="online"
        retryStatus="idle"
      />
    );

    expect(
      container.querySelector(".offline-banner")
    ).not.toBeInTheDocument();
  });

});
