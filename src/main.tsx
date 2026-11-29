import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import App from './App.tsx';
import { useConsentPreferences } from './utils/consentStorage';
import './index.css';

function ConsentGatedTelemetry() {
  const { consent } = useConsentPreferences();
  if (!consent.analytics) {
    return null;
  }
  return (
    <>
      <Analytics />
      <SpeedInsights />
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <ConsentGatedTelemetry />
  </>
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(() => {
      // Ignore registration failures (e.g. restricted private browsing contexts).
    });
  });
}
