
import type { OfflineBannerProps } from "../../types";
import "./OfflineBanner.css";

function OfflineBanner({
  status,
  retryStatus,
  title,
  message,
  successMessage,
  errorMessage,
  onRetry,
}: OfflineBannerProps) {

  // Successful retry
  if (retryStatus === "success") {
    return (
      <div className="offline-banner banner-success" role="status">
        <div className="banner-icon">✓</div>

        <div className="banner-content">
          <h3>Connection restored</h3>
          <p>{successMessage || "You're back online!"}</p>
        </div>
      </div>
    );
  }

  // Retry operation failed
  if (retryStatus === "error") {
    return (
      <div className="offline-banner banner-error" role="alert">
        <div className="banner-icon">!</div>

        <div className="banner-content">
          <h3>Reconnection failed</h3>
          <p>{errorMessage || "Please try again."}</p>
        </div>

        <button
          className="retry-button"
          onClick={() => void onRetry()}
          type="button"
        >
          Try again
        </button>
      </div>
    );
  }

  // No banner is required when everything is online.
  if (status === "online" && retryStatus === "idle") {
    return null;
  }

  // Offline or retrying state
  const isLoading = retryStatus === "loading";

  return (
    <div
      className="offline-banner banner-offline"
      role="alert"
      aria-live="assertive"
    >
      <div className="banner-icon">
        {isLoading ? (
          <span className="loading-spinner" aria-hidden="true" />
        ) : (
          "!"
        )}
      </div>

      <div className="banner-content">
        <h3>
          {isLoading
            ? "Checking connection..."
            : title || "You're currently offline"}
        </h3>

        <p>
          {isLoading
            ? "Please wait while we attempt to reconnect."
            : message || "Check your internet connection and try again."}
        </p>
      </div>

      <button
        className="retry-button"
        onClick={() => void onRetry()}
        type="button"
        disabled={isLoading}
      >
        {isLoading ? "Retrying..." : "Retry"}
      </button>
    </div>
  );
}

export default OfflineBanner;
