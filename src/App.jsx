// src/App.jsx
import { Routes, Route, NavLink } from 'react-router-dom';

// Marcará error porque aún no los creamos, es normal
import RegistroMemoria from './RegistroMemoria';
import RegistroPersistente from './RegistroPersistente';

// Página de inicio simple
function Home() {
  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold">Actividad: Efímero vs. Persistente</h1>
      <p className="mt-2 text-gray-300">Usa la navegación para probar las dos variantes.</p>
      <p className="mt-1 text-sm text-gray-500">Contexto: Bitácora de Tareas del Día</p>
    </div>
  );
}

function App() {
  return (
    // Fondo oscuro y texto blanco para todo
    <div className="min-h-screen bg-gray-900 text-white p-8">
      
      {/* Navegación Principal */}
      <nav className="flex justify-center gap-6 mb-8 border-b border-gray-700 pb-4">
        <NavLink 
          to="/" 
          className={({ isActive }) => 
            `text-lg font-medium ${isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-300'}`
          }
        >
          Inicio
        </NavLink>
        <NavLink 
          to="/memoria" 
          className={({ isActive }) => 
            `text-lg font-medium ${isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-300'}`
          }
        >
          Variante A (Memoria)
        </NavLink>
        <NavLink 
          to="/persistente" 
          className={({ isActive }) => 
            `text-lg font-medium ${isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-cyan-300'}`
          }
        >
          Variante B (Persistente)
        </NavLink>
      </nav>

      {/* Contenedor de las páginas */}
      <main className="max-w-2xl mx-auto">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/memoria" element={<RegistroMemoria />} />
          <Route path="/persistente" element={<RegistroPersistente />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;