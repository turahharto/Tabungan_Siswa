import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import { SiswaProvider } from './context/SiswaContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <SiswaProvider>
      <App />
    </SiswaProvider>
  </React.StrictMode>,
)