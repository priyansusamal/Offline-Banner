
import { describe, it, expect, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useConnectivity } from "../hooks/useConnectivity";

describe("useConnectivity Hook", () => {
  beforeEach(() => {
    Object.defineProperty(navigator, "onLine", {
      configurable: true,
      value: true,
    });
  });

  it("initializes with the browser connectivity state", () => {
    const { result } = renderHook(() => useConnectivity());

    expect(result.current.status).toBe("online");
    expect(result.current.isOnline).toBe(true);
    expect(result.current.isOffline).toBe(false);
  });

  it("detects when the browser goes offline", () => {
    const { result } = renderHook(() => useConnectivity());

    act(() => {
      window.dispatchEvent(new Event("offline"));
    });

    expect(result.current.status).toBe("offline");
    expect(result.current.isOffline).toBe(true);
    expect(result.current.isOnline).toBe(false);
  });

  it("detects when the browser comes online", () => {
    const { result } = renderHook(() => useConnectivity());

    act(() => {
      window.dispatchEvent(new Event("offline"));
    });

    act(() => {
      window.dispatchEvent(new Event("online"));
    });

    expect(result.current.status).toBe("online");
    expect(result.current.isOnline).toBe(true);
  });

  it("manually simulates offline connectivity", () => {
    const { result } = renderHook(() => useConnectivity());

    act(() => {
      result.current.simulateConnectivity("offline");
    });

    expect(result.current.status).toBe("offline");
    expect(result.current.isOffline).toBe(true);
  });

  it("manually simulates online connectivity", () => {
    const { result } = renderHook(() => useConnectivity());

    act(() => {
      result.current.simulateConnectivity("offline");
    });

    act(() => {
      result.current.simulateConnectivity("online");
    });

    expect(result.current.status).toBe("online");
    expect(result.current.isOnline).toBe(true);
  });
});
