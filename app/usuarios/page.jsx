'use client';

import { useEffect, useState } from 'react';
import { obtenerUsuarios, eliminarUsuario } from '../api'; 

export default function UsuariosPage() {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadUsuarios = () => {
    obtenerUsuarios()
      .then(data => setUsuarios(data || []))
      .catch(err => setError(err.message || 'Error al cargar usuarios'))
      .finally(() => setLoading(false));
  };
  
  useEffect(() => {
    loadUsuarios();
  }, []);
  
  const handleDelete = async (id, nombre) => {
    if (!confirm(`¿Estás seguro de eliminar al usuario ${nombre} (ID: ${id})?`)) {
      return;
    }
    setLoading(true);
    try {
      await eliminarUsuario(id);
      alert(`Usuario ${nombre} eliminado con éxito.`);
      loadUsuarios(); 
    } catch (err) {
      setError(err.message || `Error al eliminar el usuario ${nombre}`);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString('es-ES', { year: 'numeric', month: '2-digit', day: '2-digit' });
  }

  return (
    <div className="container mx-auto p-6 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Usuarios Registrados</h1>
          <p className="text-gray-600">Listado de todos los usuarios (Estándar y Premium).</p>
        </div>
        <a href="/usuarios/nuevo" className="btn btn-primary">Nuevo Usuario</a> 
      </div>

      {loading && <div className="card">Cargando usuarios...</div>}
      {error && <div className="card text-red-600">Error: {error}</div>}

      {!loading && !error && (
        <div className="card">
          {usuarios.length === 0 ? (
            <p className="text-gray-600">Aun no hay usuarios cargados.</p>
          ) : (
            <div className="divide-y">
              {/* CABECERA CON ACCIONES */}
              <div className="flex justify-between items-center py-3 font-bold text-gray-700">
                <p className="w-1/2">ID | Nombre</p>
                <p className="w-1/4 text-center">Tipo | Registro</p>
                <p className="w-1/4 text-right">Acciones</p> 
              </div>
              
              {usuarios.map((usuario) => (
                <div 
                  key={usuario.id}
                  className="flex justify-between items-center py-3 hover:bg-gray-50 transition"
                >
                  <div className="w-1/2">
                    <p className="font-semibold">{usuario.id} | {usuario.nombreCompleto}</p>
                    <p className="text-sm text-gray-600">{usuario.correoElectronico}</p>
                  </div>
                  <div className="w-1/4 text-center">
                    <span className={`text-sm font-medium ${usuario.tipoUsuario === 'Premium' ? 'text-blue-600' : 'text-gray-500'}`}>
                      {usuario.tipoUsuario}
                    </span>
                    <p className="text-sm text-gray-500">
                        Reg: {formatDate(usuario.fechaRegistro)}
                    </p>
                  </div>
                  {/* BOTONES DE ACCIÓN */}
                  <div className="w-1/4 text-right space-x-2">
                      <a 
                          href={`/usuarios/${usuario.id}/editar`}
                          className="btn btn-secondary text-xs p-1" 
                      >
                          Editar
                      </a>
                      <button 
                          className="btn btn-danger text-xs p-1" 
                          onClick={() => handleDelete(usuario.id, usuario.nombreCompleto)}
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