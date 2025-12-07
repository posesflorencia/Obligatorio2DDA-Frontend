'use client';

import { useEffect, useState } from 'react';
import { obtenerReproducciones } from '../api'; 

export default function ReproduccionesPage() {
  const [reproducciones, setReproducciones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    obtenerReproducciones()
      .then(data => setReproducciones(data || []))
      .catch(err => setError(err.message || 'Error al cargar reproducciones'))
      .finally(() => setLoading(false));
  }, []);
  
  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString('es-ES', { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit', 
        hour: '2-digit', 
        minute: '2-digit' 
    });
  }

  return (
    <div className="container mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Historial de Reproducciones</h1>
          <p className="text-gray-600">Todas las reproducciones registradas en el sistema.</p>
        </div>
        <a href="/contenidos" className="btn btn-primary">Ver Contenidos</a> 
      </div>

      {loading && <div className="card">Cargando historial...</div>}
      {error && <div className="card text-red-600">Error: {error}</div>}

      {!loading && !error && (
        <div className="card">
          {reproducciones.length === 0 ? (
            <p className="text-gray-600">Aun no hay reproducciones cargadas.</p>
          ) : (
            <div className="divide-y">
              <div className="flex justify-between items-center py-3 font-bold text-gray-700">
                <p>ID | Usuario (ID)</p>
                <p>Contenido (Cód) | Calificación</p>
              </div>
              {reproducciones.map((rep) => (
                <div 
                  key={rep.id}
                  className="flex justify-between items-center py-3 hover:bg-gray-50 transition"
                >
                  <div>
                    <p className="font-semibold">Reproducción {rep.id}</p>
                    <p className="text-sm text-gray-600">Usuario ID: {rep.usuarioId} | {formatDate(rep.fechaHora)}</p>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-medium text-gray-700">
                      Cód. {rep.contenidoCodigo} ({rep.duracionReproducida} min)
                    </span>
                    <p className="text-sm text-yellow-600">
                        {rep.calificacionEstrellas} estrellas
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}