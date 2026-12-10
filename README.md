# Offline Banner

A reusable, responsive React component that detects browser connectivity changes and provides clear offline, retrying, success, and error feedback.

## Features

- Detects browser connectivity using online and offline events.
- Simulates connectivity changes for demonstration and testing.
- Displays an offline notification banner.
- Provides an interactive retry mechanism.
- Supports loading, success, and error states.
- Supports multiple synthetic application datasets.
- Handles invalid dataset selection with a fallback.
- Responsive layout for desktop and mobile.
- Keyboard-accessible retry controls with visible focus indicators.
- Respects reduced-motion preferences.

## Tech Stack

- React
- TypeScript
- Vite
- CSS
- Vitest
- React Testing Library
- jsdom

## Project Structure

```text
src/
├── components/
│   └── OfflineBanner/
│       ├── OfflineBanner.tsx
│       └── OfflineBanner.css
├── data/
│   └── mockData.ts
├── hooks/
│   └── useConnectivity.ts
├── types/
│   └── index.ts
├── test/
│   └── setup.ts
├── __tests__/
│   ├── OfflineBanner.test.tsx
│   └── useConnectivity.test.ts
├── App.tsx
├── App.css
├── index.css
└── main.tsx
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone <your-repository-url>
cd offline-banner
npm install
```

### Run the development server

```bash
npm run dev
```

### Create a production build

```bash
npm run build
```

### Run tests

```bash
npm run test:run
```

### Run tests with coverage

```bash
npm run test:coverage
```

### Run lint

```bash
npm run lint
```

## Testing

The project includes automated tests for:

- Offline banner rendering.
- Retry button visibility and interaction.
- Loading state.
- Successful reconnection state.
- Failed reconnection state.
- Banner visibility when online.
- Initial browser connectivity.
- Browser online/offline events.
- Manual connectivity simulation.

Latest verification:

- 12 automated tests passed.
- 96% statement coverage.
- 80.76% branch coverage.
- 90% function coverage.
- 96% line coverage.
- Zero lint warnings or errors.
- Production build successful.

## Implementation Notes

The `useConnectivity` custom hook manages connectivity state and listens for browser online/offline events.

The `OfflineBanner` component is reusable and receives its state, display messages, and retry callback through props.

Synthetic datasets demonstrate how the component can be reused by different fictional applications without changing its internal implementation.

## Limitations

The browser's `navigator.onLine` property and online/offline events indicate browser-reported connectivity, not guaranteed access to the internet or a particular backend service.

The retry operation in this assessment is simulated. A production application would normally perform a real network health check or API request before confirming reconnection.

## Data

All application names and demonstration data are fictional and synthetic.