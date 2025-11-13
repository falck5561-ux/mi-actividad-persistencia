// src/RegistroMemoria.jsx
import React, { useState } from 'react';

function RegistroMemoria() {
  const [form, setForm] = useState({ tarea: '', contexto: '' });
  
  // 1. ESTADO EFÍMERO: Se inicializa vacío (`[]`) cada vez.
  // Esta es la memoria del componente.
  const [tareas, setTareas] = useState([]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.tarea.trim()) return;
    
    // 2. LÓGICA: Solo actualiza el estado en memoria.
    // No guarda en ningún otro lado.
    setTareas([...tareas, { ...form, id: Date.now() }]);
    setForm({ tarea: '', contexto: '' }); // Limpiar formulario
  };

  return (
    <div className="space-y-6">
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-cyan-400">Variante A: Registro en Memoria (useState)</h2>
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            name="tarea"
            value={form.tarea}
            onChange={handleChange}
            placeholder="Nombre de la Tarea"
            className="flex-grow bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
          <input
            type="text"
            name="contexto"
            value={form.contexto}
            onChange={handleChange}
            placeholder="Contexto (ej. Trabajo)"
            className="w-1/3 bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500"
          />
        </div>
        <button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-4 rounded-md">
          Agregar Tarea
        </button>
      </form>

      {/* Listado */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="text-lg font-semibold mb-4 text-gray-300">Tareas del Día (Se pierden al refrescar)</h3>
        {/* Lógica para mostrar la lista o un mensaje de "vacío" */}
        {tareas.length === 0 ? (
          <p className="text-gray-500">No hay tareas. Agrega una y refresca la página para ver cómo desaparece.</p>
        ) : (
          <ul className="divide-y divide-gray-700">
            {tareas.map((t) => (
              <li key={t.id} className="py-3 flex justify-between items-center">
                <span className="text-white">{t.tarea}</span>
                <span className="text-sm bg-cyan-800 text-cyan-200 px-2 py-1 rounded-full">{t.contexto || 'General'}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default RegistroMemoria;