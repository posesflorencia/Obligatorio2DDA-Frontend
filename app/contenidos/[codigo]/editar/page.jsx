'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { obtenerContenido, modificarContenido } from '../../../api'; 

export default function EditarContenidoPage() {
  const router = useRouter();
  const params = useParams();
  const codigo = params?.codigo; 
  
  const [formData, setFormData] = useState({
    titulo: '',
    descripcion: '',
    categoria: '',
    duracionMinutos: 0,
    anioEstreno: 0,
    tipoOferta: '', 
    precioSuscripcion: 0.0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // 1. Cargar datos del contenido existente (GET)
  useEffect(() => {
    if (!codigo) {
      setError("Código de contenido no proporcionado");
      setLoading(false);
      return;
    }
    
    const contenidoCodigo = parseInt(codigo, 10);

    obtenerContenido(contenidoCodigo)
      .then(data => {
        setFormData(data); 
      })
      .catch(err => setError(err.message || 'Error al cargar datos del contenido'))
      .finally(() => setLoading(false));
  }, [codigo]);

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
      
      await modificarContenido(codigo, formData);
      alert(`Contenido ${formData.titulo} modificado con éxito!`);
      router.push('/contenidos'); 
    } catch (err) {
      setError(err.message || 'No se pudo modificar el contenido');
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div className="container mx-auto p-6 max-w-xl card">Cargando datos para edición...</div>;
  if (error) return <div className="container mx-auto p-6 max-w-xl card text-red-600">Error: {error}</div>;


  return (
    <div className="container mx-auto p-6 max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Editar Contenido (Cód: {codigo})</h1>
        <a href="/contenidos" className="btn btn-secondary">Volver al Listado</a>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && <div className="text-red-600 text-sm">{error}</div>}

        {/* Campos del formulario (Mapean a ContenidoReq) */}
        <div>
          <label className="block text-sm font-medium mb-1">Título</label>
          <input
            className="input w-full"
            name="titulo"
            required
            value={formData.titulo}
            onChange={handleChange}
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
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}