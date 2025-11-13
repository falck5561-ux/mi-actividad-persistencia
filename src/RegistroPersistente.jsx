// src/RegistroPersistente.jsx
import React, { useState, useEffect } from 'react';

// 1. CLAVE ÚNICA: Definimos una clave para usar en localStorage.
const CLAVE_STORAGE = 'bitacora_tareas'; 

function RegistroPersistente() {
  const [form, setForm] = useState({ tarea: '', contexto: '' });

  // 2. ESTADO INICIAL (LEER DE LOCALSTORAGE):
  // Usamos una función "lazy initializer" en useState.
  // Esto se ejecuta UNA SOLA VEZ, al cargar el componente.
  const [tareas, setTareas] = useState(() => {
    try {
      const tareasGuardadas = localStorage.getItem(CLAVE_STORAGE);
      // Si hay tareas guardadas, las cargamos. Si no, empezamos con un array vacío.
      return tareasGuardadas ? JSON.parse(tareasGuardadas) : [];
    } catch (e) {
      console.error("No se pudo leer de localStorage", e);
      return []; // En caso de error, empezamos en blanco.
    }
  });

  // 3. SINCRONIZADOR (ESCRIBIR EN LOCALSTORAGE):
  // Este 'useEffect' vigila la variable 'tareas'.
  // CADA VEZ que 'tareas' cambie (por agregar o limpiar), este código se ejecuta.
  useEffect(() => {
    // Guardamos la lista actualizada en localStorage (convertida a string JSON).
    localStorage.setItem(CLAVE_STORAGE, JSON.stringify(tareas));
  }, [tareas]); // El array de dependencias: [tareas]

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.tarea.trim()) return;
    // La lógica es la misma: solo actualizamos el estado de React.
    // El 'useEffect' se encargará de guardarlo automáticamente.
    setTareas([...tareas, { ...form, id: Date.now() }]);
    setForm({ tarea: '', contexto: '' });
  };
  
  // 4. BOTÓN LIMPIAR (Requerido por la rúbrica)
  const limpiarLista = () => {
    setTareas([]); // Borra del estado de React
    localStorage.removeItem(CLAVE_STORAGE); // Borra de localStorage
    // (Podríamos solo hacer setTareas([]) y el useEffect lo limpiaría,
    // pero es más explícito y seguro borrar la clave directamente).
  };

  return (
    <div className="space-y-6">
      {/* Formulario (cambié a color 'teal' para distinguirlo) */}
      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4 text-teal-400">Variante B: Registro Persistente (localStorage)</h2>
        <div className="flex gap-4 mb-4">
          <input
            type="text"
            name="tarea"
            value={form.tarea}
            onChange={handleChange}
            placeholder="Nombre de la Tarea"
            className="flex-grow bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
          <input
            type="text"
            name="contexto"
            value={form.contexto}
            onChange={handleChange}
            placeholder="Contexto (ej. Trabajo)"
            className="w-1/3 bg-gray-700 text-white p-3 rounded-md border border-gray-600 focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <button type="submit" className="w-full bg-teal-600 hover:bg-teal-500 text-white font-bold py-2 px-4 rounded-md">
          Agregar Tarea
        </button>
      </form>

      {/* Listado */}
      <div className="bg-gray-800 p-6 rounded-lg shadow-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold text-gray-300">Tareas del Día (Persisten al refrescar)</h3>
          {/* El botón de limpiar requerido */}
          <button
            onClick={limpiarLista}
            className="bg-red-700 hover:bg-red-600 text-white font-bold py-1 px-3 rounded-md text-sm"
          >
            Limpiar Lista
          </button>
        </div>

        {tareas.length === 0 ? (
          <p className="text-gray-500">No hay tareas. Agrega una y refresca la página para ver cómo se mantiene.</p>
        ) : (
          <ul className="divide-y divide-gray-700">
            {tareas.map((t) => (
              <li key={t.id} className="py-3 flex justify-between items-center">
                <span className="text-white">{t.tarea}</span>
                <span className="text-sm bg-teal-800 text-teal-200 px-2 py-1 rounded-full">{t.contexto || 'General'}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default RegistroPersistente;