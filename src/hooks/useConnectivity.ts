
import { useEffect, useState } from "react";
import type { ConnectivityStatus } from "../types";

/**
 * Custom hook for monitoring and simulating connectivity.
 */
export function useConnectivity() {
  // Initialise connectivity using the browser's current state.
  const [status, setStatus] = useState<ConnectivityStatus>(
    () => navigator.onLine ? "online" : "offline"
  );

  // Listen for actual browser connectivity changes.
  useEffect(() => {
    const handleOnline = () => {
      setStatus("online");
    };

    const handleOffline = () => {
      setStatus("offline");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Remove listeners when the component using this hook unmounts.
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Manually simulate connectivity for assessment testing.
  const simulateConnectivity = (nextStatus: ConnectivityStatus) => {
    setStatus(nextStatus);
  };

  return {
    status,
    isOnline: status === "online",
    isOffline: status === "offline",
    simulateConnectivity
  };
}
