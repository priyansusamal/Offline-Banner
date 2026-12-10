# Offline Banner — Implementation Notes

## 1. Project Overview

Offline Banner is a reusable React and TypeScript frontend component designed to communicate network connectivity changes to users.

It detects browser-reported online and offline events, displays an appropriate notification, and provides a retry interaction. The component supports multiple interface states and can be reused across different fictional applications through configurable properties and synthetic datasets.

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| TypeScript | Static typing and maintainable code |
| Vite | Development server and production build |
| CSS | Component styling and responsive layout |
| Vitest | Automated testing |
| React Testing Library | Component and interaction testing |
| jsdom | Browser environment simulation during tests |

## 3. Architecture

The implementation is separated into reusable modules.

### 3.1 OfflineBanner Component

Location: `src/components/OfflineBanner/`

The main reusable UI component is responsible for displaying connectivity information.

It receives the following properties:

- `status`: Current connectivity status.
- `retryStatus`: Current retry operation state.
- `title`: Custom banner heading.
- `message`: Offline information.
- `successMessage`: Message displayed after successful reconnection.
- `errorMessage`: Message displayed when retry fails.
- `onRetry`: Callback executed when the retry button is activated.

The component does not directly manage the application's connectivity state. Instead, it receives state and callbacks from its parent, keeping its responsibilities focused on presentation.

### 3.2 useConnectivity Custom Hook

Location: `src/hooks/useConnectivity.ts`

A custom React hook manages browser connectivity state.

Its responsibilities include:

1. Initialising connectivity using `navigator.onLine`.
2. Listening for browser `online` events.
3. Listening for browser `offline` events.
4. Updating the connectivity state when events occur.
5. Providing a manual simulation function for assessment testing.
6. Removing event listeners when the component using the hook is unmounted.

The hook exposes the current status, online/offline boolean values, and a connectivity simulation function.

### 3.3 Synthetic Dataset

Location: `src/data/mockData.ts`

Two fictional application datasets are provided:

- Nexa Workspace
- CloudDesk

Each dataset contains application-specific banner messages and retry feedback.

A helper function retrieves a dataset using its ID. This demonstrates how the same banner component can be reused in different application contexts.

### 3.4 Type Definitions

Location: `src/types/index.ts`

TypeScript definitions provide a consistent structure for:

- Connectivity status
- Retry status
- Offline banner properties
- Synthetic application datasets

This helps reduce incorrect property usage and improves code maintainability.

### 3.5 Application Integration

Location: `src/App.tsx`

The main application integrates the custom hook, reusable banner component, and synthetic datasets.

It provides the demonstration interface for:

- Switching between online and offline states.
- Selecting different datasets.
- Triggering retry operations.
- Displaying loading, success, and error feedback.
- Handling invalid dataset selections.

## 4. Connectivity and Retry Workflow

The application follows this general workflow:

1. The browser's initial connectivity state is read.
2. The custom hook subscribes to online and offline events.
3. When the browser reports an offline state, the application updates its state.
4. The banner displays an offline notification.
5. The user can activate the Retry button.
6. The application displays a loading state while the retry simulation runs.
7. The simulation displays either success or error feedback according to the current simulated connectivity state.

The successful recovery control in the demonstration interface is also used to simulate reconnection.

## 5. Banner States

| State | Behaviour |
|---|---|
| Offline | Displays an offline message and Retry button |
| Loading | Displays a progress indicator and disables retry |
| Success | Displays a reconnection confirmation |
| Error | Displays failure feedback and allows another retry |
| Online and idle | Hides the banner |

## 6. Validation and Reusability

The implementation includes:

- Two independent synthetic datasets.
- Dataset lookup using a unique ID.
- Handling of invalid dataset selections.
- A fallback to the default dataset.
- Configurable messages through component properties.
- A reusable component that is not tied to one fictional application.

## 7. Accessibility and Responsive Design

The component includes:

- Semantic button elements.
- Accessible status and alert roles.
- Keyboard-operable retry interactions.
- Visible keyboard focus styling.
- Responsive styling for smaller screens.
- Reduced-motion support through the `prefers-reduced-motion` media query.

## 8. Automated Testing

The project uses Vitest and React Testing Library.

### OfflineBanner component tests

The component tests verify:

1. Offline banner rendering.
2. Retry button visibility.
3. Retry callback execution.
4. Loading state rendering.
5. Error state rendering.
6. Success state rendering.
7. Banner visibility when online and idle.

### Connectivity hook tests

The hook tests verify:

1. Initial browser connectivity.
2. Offline event detection.
3. Online event detection.
4. Manual offline simulation.
5. Manual online simulation.

### Latest test results

| Metric | Result |
|---|---:|
| Test files passed | 2 |
| Automated tests passed | 12 |
| Statement coverage | 96% |
| Branch coverage | 80.76% |
| Function coverage | 90% |
| Line coverage | 96% |
| Lint warnings | 0 |
| Lint errors | 0 |
| Production build | Successful |

## 9. Limitations and Future Improvements

The current implementation is a frontend demonstration using browser connectivity events and simulated retry behaviour.

`navigator.onLine` does not guarantee that the internet or a particular backend service is reachable.

Potential production improvements include:

- Performing an actual API health check during retry.
- Integrating backend connectivity monitoring.
- Adding automated integration tests for the complete application workflow.
- Supporting configurable retry intervals and retry limits.
- Persisting relevant user actions when offline.

## 10. Conclusion

The project demonstrates a modular, reusable, typed React component for communicating connectivity changes.

The separation of UI, state management, data, and type definitions makes the implementation easier to maintain and extend. Automated tests, responsive styling, and accessibility considerations support the reliability and usability of the component.

All demonstration application names and datasets are fictional and synthetic.