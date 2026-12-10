
import { useState } from "react";
import { useConnectivity } from "./hooks/useConnectivity";
import { getMockDataset, mockDatasets } from "./data/mockData";
import OfflineBanner from "./components/OfflineBanner/OfflineBanner";
import type { RetryStatus } from "./types";
import "./App.css";

function App() {
  const {
    status,
    isOnline,
    simulateConnectivity,
  } = useConnectivity();

  const [retryStatus, setRetryStatus] = useState<RetryStatus>("idle");
  const [selectedId, setSelectedId] = useState("nexa");

  const dataset = getMockDataset(selectedId);

  // Simulated asynchronous retry operation.
  const handleRetry = async () => {
    if (retryStatus === "loading") return;

    setRetryStatus("loading");

    await new Promise((resolve) => setTimeout(resolve, 1800));

    if (isOnline) {
      setRetryStatus("success");
    } else {
      setRetryStatus("error");
    }
  };

  // Simulate connectivity changes.
  const handleConnectivityChange = (
    nextStatus: "online" | "offline"
  ) => {
    simulateConnectivity(nextStatus);
    setRetryStatus("idle");
  };

  // Simulate a successful recovery for demonstration.
  const handleSuccessfulRecovery = () => {
    simulateConnectivity("online");
    setRetryStatus("success");
  };

  // Handle invalid or missing datasets.
  if (!dataset) {
    return (
      <main className="app-shell">
        <section className="empty-state">
          <div className="empty-icon">?</div>

          <h1>Dataset unavailable</h1>

          <p>
            The selected application dataset could not be found.
            Please choose a valid dataset.
          </p>

          <button
            className="primary-button"
            onClick={() => {
              setSelectedId("nexa");
              setRetryStatus("idle");
            }}
          >
            Restore default dataset
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="app-shell">

      {/* Header */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">N</div>

          <div>
            <h1>NetStatus</h1>
            <span>Connectivity Monitor</span>
          </div>
        </div>

        <div
          className={`connection-pill ${
            isOnline ? "connected" : "disconnected"
          }`}
        >
          <span className="status-dot" />
          {isOnline ? "Online" : "Offline"}
        </div>
      </header>

      {/* Hero */}
      <section className="hero-section">
        <span className="eyebrow">
          FRONTEND DEVELOPMENT ASSESSMENT
        </span>

        <h2>
          Connection management,
          <br />
          <span>made simple.</span>
        </h2>

        <p>
          A reusable offline notification prototype with
          simulated connectivity, intelligent retry handling
          and responsive UI.
        </p>
      </section>

      {/* Simulation controls */}
      <section className="control-panel">
        <div className="section-heading">
          <div>
            <span className="eyebrow">CONTROL CENTER</span>
            <h3>Simulation settings</h3>
          </div>

          <span className="live-label">● LIVE DEMO</span>
        </div>

        <div className="control-grid">

          {/* Dataset selection */}
          <div className="control-group">
            <label htmlFor="dataset-select">
              Application dataset
            </label>

            <select
              id="dataset-select"
              value={selectedId}
              onChange={(event) => {
                setSelectedId(event.target.value);
                setRetryStatus("idle");
              }}
            >
              {mockDatasets.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.applicationName}
                </option>
              ))}

              <option value="unknown">
                Invalid dataset (test)
              </option>
            </select>
          </div>

          {/* Connectivity simulation */}
          <div className="control-group">
            <label>Simulate connectivity</label>

            <div className="simulation-buttons">
              <button
                type="button"
                className={`sim-button ${
                  isOnline ? "active-online" : ""
                }`}
                onClick={() =>
                  handleConnectivityChange("online")
                }
                aria-pressed={isOnline}
              >
                <span>●</span> Online
              </button>

              <button
                type="button"
                className={`sim-button ${
                  !isOnline ? "active-offline" : ""
                }`}
                onClick={() =>
                  handleConnectivityChange("offline")
                }
                aria-pressed={!isOnline}
              >
                <span>●</span> Offline
              </button>
            </div>

            {/* Successful recovery testing */}
            <button
              type="button"
              className="recovery-button"
              onClick={handleSuccessfulRecovery}
            >
              ✓ Simulate successful recovery
            </button>
          </div>
        </div>
      </section>

      {/* Component preview */}
      <section className="demo-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">COMPONENT PREVIEW</span>
            <h3>{dataset.applicationName}</h3>
          </div>

          <span className="preview-label">
            Reusable component
          </span>
        </div>

        <div className="preview-container">
          <OfflineBanner
            status={status}
            retryStatus={retryStatus}
            title={dataset.title}
            message={dataset.message}
            successMessage={dataset.successMessage}
            errorMessage={dataset.errorMessage}
            onRetry={handleRetry}
          />

          {status === "online" && retryStatus === "idle" && (
            <div className="online-placeholder">
              <div className="online-icon">✓</div>

              <h3>Everything is connected</h3>

              <p>
                Your application is online and ready to use.
                Switch to Offline mode to test the banner.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Feature cards */}
      <section className="info-grid">
        <article className="info-card">
          <span className="info-icon">↗</span>

          <h4>Connectivity detection</h4>

          <p>
            Browser online and offline events with
            manual simulation.
          </p>
        </article>

        <article className="info-card">
          <span className="info-icon">⟳</span>

          <h4>Retry mechanism</h4>

          <p>
            Simulated asynchronous retry with loading
            and result states.
          </p>
        </article>

        <article className="info-card">
          <span className="info-icon">◇</span>

          <h4>Reusable architecture</h4>

          <p>
            One component supports multiple fictional
            application datasets.
          </p>
        </article>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>NETSTATUS · FE-065</span>

        <span>
          Creare Mind Technical Assessment · 2026
        </span>
      </footer>

    </main>
  );
}

export default App;
