'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { crearUsuarioEstandar, crearUsuarioPremium } from '../../api'; // <<-- RUTA CORREGIDA

export default function NuevoUsuarioPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombreCompleto: '',
    correoElectronico: '',
    fechaRegistro: new Date().toISOString().split('T')[0], // Formato YYYY-MM-DD
    tipoUsuario: 'Estándar', // Estado para controlar qué tipo crear
    fechaInicioMembresiaPremium: new Date().toISOString().split('T')[0], 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    // Lógica para inicializar la fecha Premium cuando se cambia el tipo
    if (name === 'tipoUsuario' && value === 'Premium') {
        setFormData(prev => ({ ...prev, fechaInicioMembresiaPremium: new Date().toISOString().split('T')[0] }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    // Separamos el tipo de usuario y el campo Premium para estructurar el DTO correcto
    const { tipoUsuario, fechaInicioMembresiaPremium, ...baseData } = formData;
    
    try {
        if (tipoUsuario === 'Premium') {
            const premiumData = { ...baseData, fechaInicioMembresiaPremium };
            await crearUsuarioPremium(premiumData);
            alert("Usuario Premium creado con éxito!");
        } else {
            await crearUsuarioEstandar(baseData);
            alert("Usuario Estándar creado con éxito!");
        }

        router.push('/usuarios'); // Redirige a la lista
    } catch (err) {
      setError(err.message || 'No se pudo crear el usuario');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-6 max-w-xl">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Nuevo Usuario</h1>
        <a href="/usuarios" className="btn btn-secondary">Volver al Listado</a>
      </div>

      <form onSubmit={handleSubmit} className="card space-y-4">
        {error && <div className="text-red-600 text-sm">{error}</div>}
        
        {/* Selector de Tipo de Usuario */}
        <div>
          <label className="block text-sm font-medium mb-1">Tipo de Usuario</label>
          <select
            className="select w-full"
            name="tipoUsuario"
            value={formData.tipoUsuario}
            onChange={handleChange}
            required
          >
            <option value="Estándar">Estándar</option>
            <option value="Premium">Premium</option>
          </select>
        </div>

        {/* Campos Base */}
        <div>
          <label className="block text-sm font-medium mb-1">Nombre Completo</label>
          <input
            className="input w-full"
            name="nombreCompleto"
            required
            value={formData.nombreCompleto}
            onChange={handleChange}
            placeholder="Nombre completo"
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
            placeholder="correo@mail.com"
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
        
        {/* Campo de Fecha Premium (SOLO VISIBLE SI ES PREMIUM) */}
        {formData.tipoUsuario === 'Premium' && (
            <div className="bg-blue-50 p-4 rounded-md">
                <label className="block text-sm font-medium mb-1 text-blue-700">Fecha Inicio Membresía Premium</label>
                <input
                    className="input w-full"
                    name="fechaInicioMembresiaPremium"
                    type="date"
                    required
                    value={formData.fechaInicioMembresiaPremium}
                    onChange={handleChange}
                />
            </div>
        )}
        
        <div className="flex justify-end space-x-3">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Guardando...' : `Crear Usuario ${formData.tipoUsuario}`}
          </button>
        </div>
      </form>
    </div>
  );
}