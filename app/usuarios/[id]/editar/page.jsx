'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
// La ruta es ../../../api
import { obtenerUsuario, modificarUsuario, modificarUsuarioPremium } from '../../../api'; 

export default function EditarUsuarioPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;
  
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    correoElectronico: '',
    fechaRegistro: '',
    fechaInicioMembresiaPremium: null, // Incluimos el campo Premium en el estado
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [initialData, setInitialData] = useState(null); 

  // 1. Cargar datos del usuario existente (GET)
  useEffect(() => {
    if (!id) {
      setError("ID de usuario no proporcionado");
      setLoading(false);
      return;
    }
    
    const userId = parseInt(id, 10);

    obtenerUsuario(userId)
      .then(data => {
        // Formatear las fechas a YYYY-MM-DD
        const formattedRegDate = data.fechaRegistro ? new Date(data.fechaRegistro).toISOString().split('T')[0] : '';
        const formattedPremDate = data.fechaInicioMembresiaPremium ? new Date(data.fechaInicioMembresiaPremium).toISOString().split('T')[0] : null;

        const dataToEdit = {
            nombreCompleto: data.nombreCompleto,
            correoElectronico: data.correoElectronico,
            fechaRegistro: formattedRegDate,
            fechaInicioMembresiaPremium: formattedPremDate, // <-- Carga el valor si existe
        };
        setFormData(dataToEdit);
        setInitialData(data); 
      })
      .catch(err => {
        if (err.message && err.message.includes("Usuario no encontrado")) {
            setError("Usuario no encontrado o ID inválido.");
        } else {
            setError(err.message || 'Error al cargar datos del usuario');
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    if (!initialData) {
        setError("Error: Datos iniciales no cargados.");
        setLoading(false);
        return;
    }
    
    // Preparamos los datos base para enviar
    const baseData = {
        nombreCompleto: formData.nombreCompleto,
        correoElectronico: formData.correoElectronico,
        fechaRegistro: formData.fechaRegistro
    };

    try {
        if (initialData.tipoUsuario === 'Premium') {
            // Llama al endpoint de modificación Premium con los 4 campos
            const premiumData = { 
                ...baseData, 
                fechaInicioMembresiaPremium: formData.fechaInicioMembresiaPremium 
            };
            await modificarUsuarioPremium(id, premiumData);
            alert(`Usuario Premium ${formData.nombreCompleto} modificado con éxito!`);

        } else {
            // Llama al endpoint de modificación general/estándar
            await modificarUsuario(id, baseData);
            alert(`Usuario ${formData.nombreCompleto} modificado con éxito!`);
        }
        
        router.push('/usuarios'); 
    } catch (err) {
      setError(err.message || 'No se pudo modificar el usuario');
    } finally {
      setLoading(false);
    }
  };
  
  if (loading) return <div className="container mx-auto p-6 max-w-xl card">Cargando datos para edición...</div>;
  if (error) return <div className="container mx-auto p-6 max-w-xl card text-red-600">Error: {error}</div>;


  return (
    <div className="container mx-auto p-6 max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Editar Usuario (ID: {id})</h1>
        <a href="/usuarios" className="btn btn-secondary">Volver al Listado</a>
      </div>
        <div className="text-sm text-gray-700 bg-yellow-50 p-3 rounded-md mb-4">
            <p className="font-bold">Información de edición:</p>
            <p>Tipo de Usuario: <span className="font-semibold">{initialData?.tipoUsuario}</span></p>
        </div>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && <div className="text-red-600 text-sm">{error}</div>}
        
        {/* Campos Base */}
        <div>
          <label className="block text-sm font-medium mb-1">Nombre Completo</label>
          <input
            className="input w-full"
            name="nombreCompleto"
            required
            value={formData.nombreCompleto}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Correo Electrónico</label>
          <input
            className="input w-full"
            name="correoElectronico"
            type="email"
            required
            value={formData.correoElectronico}
            onChange={handleChange}
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Fecha de Registro</label>
          <input
            className="input w-full"
            name="fechaRegistro"
            type="date"
            required
            value={formData.fechaRegistro}
            onChange={handleChange}
          />
        </div>
        
        {/* CAMPO PREMIUM CONDICIONAL Y EDITABLE */}
        {initialData?.tipoUsuario === 'Premium' && (
            <div className="bg-blue-50 p-4 rounded-md">
                <label className="block text-sm font-medium mb-1 text-blue-700">Fecha Inicio Membresía Premium</label>
                <input
                    className="input w-full"
                    name="fechaInicioMembresiaPremium"
                    type="date"
                    required
                    value={formData.fechaInicioMembresiaPremium || ''}
                    onChange={handleChange}
                />
            </div>
        )}
        
        <div className="flex justify-end space-x-3">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Guardando...' : 'Guardar Cambios'}
          </button>
        </div>
      </form>
    </div>
  );
}