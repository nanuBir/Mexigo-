import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import './shared/styles/global.css'

window.addEventListener('error', (event) => {
  const msg = event.error ? (event.error.stack || event.error.message) : event.message;
  const div = document.createElement('div');
  div.style.cssText = 'background: #ffe6e6; color: #900; padding: 20px; font-family: monospace; white-space: pre-wrap; word-break: break-all; z-index: 999999; position: fixed; top: 0; left: 0; right: 0; max-height: 100vh; overflow: auto;';
  div.textContent = `Global Error:\n${msg}\nAt: ${event.filename}:${event.lineno}:${event.colno}`;
  if (document.body) document.body.appendChild(div);
});

window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  const msg = reason instanceof Error ? (reason.stack || reason.message) : String(reason);
  const div = document.createElement('div');
  div.style.cssText = 'background: #ffe6e6; color: #900; padding: 20px; font-family: monospace; white-space: pre-wrap; word-break: break-all; z-index: 999999; position: fixed; top: 0; left: 0; right: 0; max-height: 100vh; overflow: auto;';
  div.textContent = `Unhandled Rejection:\n${msg}`;
  if (document.body) document.body.appendChild(div);
});

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, { hasError: boolean; error: Error | null }> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("ErrorBoundary caught an error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: '20px', background: '#ffe6e6', color: '#900', fontFamily: 'monospace', whiteSpace: 'pre-wrap', wordBreak: 'break-all', height: '100vh', overflow: 'auto' }}>
          <h2>React ErrorBoundary Caught an Error</h2>
          <p><strong>{this.state.error?.message}</strong></p>
          <pre>{this.state.error?.stack}</pre>
        </div>
      );
    }
    return this.props.children;
  }
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </React.StrictMode>
)
