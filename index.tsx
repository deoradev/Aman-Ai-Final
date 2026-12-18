import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './Aman-Ai--main/App';

// Calm failure surface (Phase 1): users in distress should never see
// stack traces. Log details to console for developers; show only a
// gentle message and a way back in.
const showCalmError = () => {
  const root = document.getElementById('root');
  if (!root || root.dataset.amanErrorShown) return;
  root.dataset.amanErrorShown = '1';
  root.innerHTML = `
    <div style="padding:40px 24px;text-align:center;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1e293b;max-width:440px;margin:12vh auto;">
      <div style="width:96px;height:96px;margin:0 auto 24px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#ffe9b8,#f59e0b 45%,#0f766e 100%);box-shadow:0 0 50px rgba(245,158,11,.4);"></div>
      <h2 style="margin:0 0 10px;font-size:24px;">Aman hit a small bump.</h2>
      <p style="margin:0 0 24px;color:#64748b;line-height:1.6;">Nothing you shared is lost. Take a breath, then tap below — Aman will be right here.</p>
      <button onclick="window.location.reload()" style="background:#f59e0b;color:white;border:none;padding:14px 34px;border-radius:999px;cursor:pointer;font-weight:700;font-size:16px;">Come back in</button>
    </div>`;
};

window.addEventListener('error', (event) => {
  console.error('Global error:', event.error || event.message);
  // Only replace the UI if the app never mounted.
  if (!document.getElementById('root')?.hasChildNodes()) showCalmError();
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', event.reason);
});

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Could not find root element to mount to');
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
