'use client';

import { useEffect, useState } from 'react';
import { obtenerContenidos, eliminarContenido } from '../api'; 

export default function ContenidosPage() {
  const [contenidos, setContenidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadContenidos = () => {
    obtenerContenidos()
      .then(data => setContenidos(data || []))
      .catch(err => setError(err.message || 'Error al cargar contenidos'))
      .finally(() => setLoading(false));
  };
  
  useEffect(() => {
    loadContenidos();
  }, []);
  
  const handleDelete = async (codigo, titulo) => {
    if (!confirm(`¿Estás seguro de eliminar el contenido "${titulo}" (CÓD: ${codigo})?`)) {
      return;
    }
    setLoading(true);
    try {
      await eliminarContenido(codigo);
      alert(`Contenido "${titulo}" eliminado con éxito.`);
      loadContenidos(); 
    } catch (err) {
      setError(err.message || `Error al eliminar el contenido "${titulo}"`);
    } finally {
      setLoading(false);
    }
  };
  
  const formatPrice = (price) => {
    return price === 0.0 ? 'GRATIS' : `$${price.toFixed(2)}`;
  }

  return (
    <div className="container mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Contenidos Disponibles</h1>
          <p className="text-gray-600">Listado de todas las películas y series.</p>
        </div>
        <a href="/contenidos/nuevo" className="btn btn-primary">Nuevo Contenido</a> 
      </div>

      {loading && <div className="card">Cargando contenidos...</div>}
      {error && <div className="card text-red-600">Error: {error}</div>}

      {!loading && !error && (
        <div className="card">
          {contenidos.length === 0 ? (
            <p className="text-gray-600">Aun no hay contenidos cargados.</p>
          ) : (
            <div className="divide-y">
              {/* CABECERA CON ACCIONES */}
              <div className="flex justify-between items-center py-3 font-bold text-gray-700">
                <p className="w-1/2">Cód. | Título (Oferta)</p>
                <p className="w-1/4 text-center">Precio | Estreno</p>
                <p className="w-1/4 text-right">Acciones</p> 
              </div>

              {contenidos.map((contenido) => (
                <div 
                  key={contenido.codigo}
                  className="flex justify-between items-center py-3 hover:bg-gray-50 transition"
                >
                  <div className="w-1/2">
                    <p className="font-semibold">{contenido.codigo} | {contenido.titulo}</p>
                    <p className="text-sm text-gray-600">{contenido.categoria} ({contenido.duracionMinutos} min)</p>
                  </div>
                  <div className="w-1/4 text-center">
                    <span className={`text-sm font-medium ${contenido.precioSuscripcion > 0 ? 'text-gray-700' : 'text-green-600'}`}>
                      {formatPrice(contenido.precioSuscripcion)}
                    </span>
                    <p className="text-sm text-gray-500">
                        {contenido.anioEstreno} ({contenido.tipoOferta})
                    </p>
                  </div>
                   {/* BOTONES DE ACCIÓN */}
                  <div className="w-1/4 text-right space-x-2">
                      <a 
                          href={`/contenidos/${contenido.codigo}/editar`}
                          className="btn btn-secondary text-xs p-1" 
                      >
                          Editar
                      </a>
                      <button 
                          className="btn btn-danger text-xs p-1" 
                          onClick={() => handleDelete(contenido.codigo, contenido.titulo)}
                      >
                          Eliminar
                      </button>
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