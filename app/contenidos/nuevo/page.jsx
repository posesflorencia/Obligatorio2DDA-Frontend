'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { crearContenido } from '../../api'; 

export default function NuevoContenidoPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: '',
    duracionMinutos: 90,
    anioEstreno: new Date().getFullYear(),
    tipoOferta: 'COMPRA', 
    precioSuscripcion: 0.0,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value, type } = e.target;
    
    let newValue = value;

    if (type === 'number') {
        if (name === 'precioSuscripcion') {
             newValue = parseFloat(value);
        } else {
             newValue = parseInt(value);
        }
    }
    
    setFormData((prev) => ({ ...prev, [name]: newValue }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isNaN(formData.duracionMinutos) || formData.duracionMinutos <= 0) {
          throw new Error("La duración debe ser un número positivo.");
      }
      if (isNaN(formData.anioEstreno) || formData.anioEstreno === 0) {
          throw new Error("El año de estreno no es válido.");
      }
      
      await crearContenido(formData);
      alert("Contenido creado con éxito!");
      router.push('/contenidos'); 
    } catch (err) {
      setError(err.message || 'No se pudo crear el contenido');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Nuevo Contenido</h1>
        <a href="/contenidos" className="btn btn-secondary">Volver al Listado</a>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && <div className="text-red-600 text-sm">{error}</div>}

        {/* Campo Título */}
        <div>
          <label className="block text-sm font-medium mb-1">Título</label>
          <input
            className="input w-full"
            name="titulo"
            required
            value={formData.titulo}
            onChange={handleChange}
            placeholder="Título del Contenido"
          />
        </div>

        {/* Campo Descripción */}
        <div>
          <label className="block text-sm font-medium mb-1">Descripción</label>
          <textarea
            className="input w-full"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows="3"
          />
        </div>
        
        {/* Campo Categoría */}
        <div>
          <label className="block text-sm font-medium mb-1">Categoría</label>
          <input
            className="input w-full"
            name="categoria"
            required
            value={formData.categoria}
            onChange={handleChange}
            placeholder="Ciencia Ficción, Comedia, Documental..."
          />
        </div>

        {/* Fila de Campos Numéricos */}
        <div className="grid grid-cols-2 gap-4">
            {/* Duración */}
            <div>
              <label className="block text-sm font-medium mb-1">Duración (min)</label>
              <input
                className="input w-full"
                name="duracionMinutos"
                type="number"
                required
                min="1"
                value={formData.duracionMinutos}
                onChange={handleChange}
              />
            </div>

            {/* Año Estreno */}
            <div>
              <label className="block text-sm font-medium mb-1">Año de Estreno</label>
              <input
                className="input w-full"
                name="anioEstreno"
                type="number"
                required
                value={formData.anioEstreno}
                onChange={handleChange}
              />
            </div>
        </div>

        {/* Tipo de Oferta y Precio */}
        <div className="grid grid-cols-2 gap-4">
            {/* Tipo de Oferta */}
            <div>
              <label className="block text-sm font-medium mb-1">Tipo de Oferta</label>
              <select
                className="select w-full"
                name="tipoOferta"
                required
                value={formData.tipoOferta}
                onChange={handleChange}
              >
                <option value="COMPRA">COMPRA</option>
                <option value="ALQUILER">ALQUILER</option>
              </select>
            </div>

            {/* Precio */}
            <div>
              <label className="block text-sm font-medium mb-1">Precio Suscripción ($)</label>
              <input
                className="input w-full"
                name="precioSuscripcion"
                type="number"
                step="0.01"
                min="0.00"
                required
                value={formData.precioSuscripcion}
                onChange={handleChange}
              />
            </div>
        </div>
        
        <div className="flex justify-end space-x-3">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Guardando...' : 'Crear Contenido'}
          </button>
        </div>
      </form>
    </div>
  );
}