import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './Aman-Ai--main/App';

// One-time rescue to clear old broken service worker caches and unregister stale SWs
const RESCUE_KEY = 'amandigitalcare-sw-rescue-v23';
try {
  if (localStorage.getItem(RESCUE_KEY) !== 'true') {
    localStorage.setItem(RESCUE_KEY, 'true');
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        for (const registration of registrations) {
          registration.unregister();
        }
      });
    }
    if ('caches' in window) {
      caches.keys().then(keys => {
        Promise.all(keys.map(key => caches.delete(key))).then(() => {
          window.location.reload();
        });
      });
    }
  }
} catch (e) {
  console.warn('Rescue script warning:', e);
}

// Global error handling for issues outside of React's scope
window.addEventListener('error', (event) => {
  console.error('Global error:', {
    message: event.message,
    filename: event.filename,
    lineno: event.lineno,
    colno: event.colno,
    error: event.error
  });

  // Display visual error overlay on screen
  const root = document.getElementById('root');
  if (root) {
    root.innerHTML = `
      <div style="padding: 24px; color: #991b1b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background: #fef2f2; border: 1px solid #fee2e2; margin: 20px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        <h3 style="margin-top:0; font-size: 18px; font-weight: 700; color: #7f1d1d;">Application Startup Error Detected</h3>
        <p style="margin: 8px 0; font-size: 14px;"><strong>Message:</strong> ${event.message}</p>
        <p style="margin: 8px 0; font-size: 14px;"><strong>File:</strong> ${event.filename}:${event.lineno}:${event.colno}</p>
        <div style="margin-top: 14px;">
          <strong>Stack Trace:</strong>
          <pre style="white-space: pre-wrap; font-family: monospace; font-size: 12px; background: #f1f5f9; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0; margin-top: 6px; max-height: 250px; overflow-y: auto; color: #334155;">${event.error?.stack || 'No stack trace available. Make sure details are enabled.'}</pre>
        </div>
        <button onclick="window.location.reload()" style="background:#dc2626; color:white; border:none; padding:10px 20px; border-radius:6px; cursor:pointer; font-weight: 600; margin-top: 12px; font-size: 14px; transition: background 0.2s;">Reload App</button>
      </div>
    `;
  }
});

window.addEventListener('unhandledrejection', (event) => {
  console.error('Unhandled promise rejection:', {
    reason: event.reason
  });

  // Display visual rejection overlay on screen
  const root = document.getElementById('root');
  if (root) {
    const errorMsg = event.reason?.message || String(event.reason);
    const errorStack = event.reason?.stack || 'No stack trace available.';
    root.innerHTML = `
      <div style="padding: 24px; color: #991b1b; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background: #fef2f2; border: 1px solid #fee2e2; margin: 20px; border-radius: 12px; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1);">
        <h3 style="margin-top:0; font-size: 18px; font-weight: 700; color: #7f1d1d;">Unhandled Promise Rejection</h3>
        <p style="margin: 8px 0; font-size: 14px;"><strong>Reason:</strong> ${errorMsg}</p>
        <div style="margin-top: 14px;">
          <strong>Stack Trace:</strong>
          <pre style="white-space: pre-wrap; font-family: monospace; font-size: 12px; background: #f1f5f9; padding: 12px; border-radius: 6px; border: 1px solid #e2e8f0; margin-top: 6px; max-height: 250px; overflow-y: auto; color: #334155;">${errorStack}</pre>
        </div>
        <button onclick="window.location.reload()" style="background:#dc2626; color:white; border:none; padding:10px 20px; border-radius:6px; cursor:pointer; font-weight: 600; margin-top: 12px; font-size: 14px; transition: background 0.2s;">Reload App</button>
      </div>
    `;
  }
});

// --- Service Worker Registration ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    // Use a relative path. In standard deployments, this resolves correctly.
    // In preview environments, cross-origin restrictions often block SWs.
    const swUrl = './service-worker.js';
    
    navigator.serviceWorker.register(swUrl)
      .then(registration => {
        console.log('ServiceWorker registration successful with scope: ', registration.scope);
      })
      .catch(error => {
        // Handle common environment-specific errors gracefully.
        // "Script origin" errors occur when the SW file is served from a different origin 
        // or when running in a null-origin iframe (common in online code editors).
        if (error.message.includes('Script origin') || error.message.includes('MIME type')) {
            console.info('ServiceWorker functionality disabled: Environment restriction (Script origin/MIME type). This is normal in preview mode.');
        } else {
             console.warn('ServiceWorker registration failed:', error);
        }
      });
  });
}
// ---------------------------------


const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);