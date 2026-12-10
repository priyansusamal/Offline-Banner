
/**
 * Represents the current network connectivity.
 */
export type ConnectivityStatus = "online" | "offline";

/**
 * Represents the state of a retry operation.
 */
export type RetryStatus = "idle" | "loading" | "success" | "error";

/**
 * Properties accepted by the reusable OfflineBanner component.
 */
export interface OfflineBannerProps {
  status: ConnectivityStatus;

  retryStatus: RetryStatus;

  title?: string;

  message?: string;

  successMessage?: string;

  errorMessage?: string;

  onRetry: () => void | Promise<void>;
}

/**
 * Represents a fictional application dataset.
 */
export interface MockDataset {
  id: string;
  applicationName: string;
  title: string;
  message: string;
  successMessage: string;
  errorMessage: string;
}
