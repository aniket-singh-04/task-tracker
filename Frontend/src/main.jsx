import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { Toaster } from 'react-hot-toast'
import ErrorBoundary from './components/common/ErrorBoundary'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ErrorBoundary>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 2800,
          style: {
            border: '1px solid #e2e8f0',
            borderRadius: '14px',
            color: '#0f172a',
            boxShadow: '0 12px 30px rgba(30, 41, 59, 0.12)',
          },
        }}
      />
    </ErrorBoundary>
  </React.StrictMode>,
)
