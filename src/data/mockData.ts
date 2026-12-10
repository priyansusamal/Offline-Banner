
import type { MockDataset } from "../types";

/**
 * Fictional application datasets.
 * All information is synthetic.
 */

export const mockDatasets: MockDataset[] = [
  {
    id: "nexa",
    applicationName: "Nexa Workspace",
    title: "You're currently offline",
    message:
      "Your internet connection appears to be unavailable. Please check your network and try again.",
    successMessage:
      "Connection restored! You're back online.",
    errorMessage:
      "Unable to reconnect. Please try again."
  },

  {
    id: "clouddesk",
    applicationName: "CloudDesk",
    title: "Connection interrupted",
    message:
      "CloudDesk cannot reach the network right now. Your workspace is waiting for reconnection.",
    successMessage:
      "CloudDesk is connected again!",
    errorMessage:
      "Reconnection failed. Check your connection."
  }
];

/**
 * Returns a dataset using its ID.
 */
export const getMockDataset = (
  id: string
): MockDataset | undefined => {
  return mockDatasets.find((dataset) => dataset.id === id);
};
