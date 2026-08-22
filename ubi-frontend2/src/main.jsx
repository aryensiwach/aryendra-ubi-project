import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css' // 🔥 YE LINE MISSING THI! Iske bina design nahi aayega 🔥
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)