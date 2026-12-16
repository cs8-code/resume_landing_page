import { StrictMode } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App';
import { LanguageProvider } from './context/LanguageContext';
import { ErrorBoundary } from './components/ErrorBoundary';

// Shared by the browser entry (main.tsx) and the build-time pre-render (entry-server.tsx).
// Both must render the same tree, or hydration will not match.
export function Root() {
  return (
    <StrictMode>
      <SpeedInsights />
      <ErrorBoundary>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </ErrorBoundary>
    </StrictMode>
  );
}
