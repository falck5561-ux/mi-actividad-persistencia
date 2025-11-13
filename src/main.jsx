// src/main.jsx
import { StrictMode } from 'react' // (El tuyo usa 'react', está bien, déjalo como 'react')
import { createRoot } from 'react-dom/client' // (El tuyo usa 'react-dom/client', está perfecto)
import './index.css'
import App from './App.jsx'


import { BrowserRouter } from 'react-router-dom' // <-- 1. Importa esto

// (El tuyo usa createRoot, es más moderno, está perfecto. Lo dejamos así)
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* <-- 2. Envuelve <App /> aquí */}
      <App />
    </BrowserRouter> {/* <-- 3. Cierra el wrapper aquí */}
  </StrictMode>,
)
