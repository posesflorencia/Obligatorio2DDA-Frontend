'use client';

export default function Home() {
  return (
    <div className="container mx-auto p-6">
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <h1 className="text-4xl font-bold">Gestor de Contenidos y Usuarios (DDA)</h1>
        <p className="text-gray-600">Dashboard simple para demostrar la conexión y lógica de la API Spring Boot.</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <a href="/usuarios" className="card hover:shadow-md transition text-center">
            <h2 className="text-xl font-semibold">Usuarios (CRUD)</h2>
            <p className="text-sm text-gray-600">Crear, Listar, Editar y Eliminar usuarios.</p>
          </a>
          <a href="/contenidos" className="card hover:shadow-md transition text-center">
            <h2 className="text-xl font-semibold">Contenidos (CRUD)</h2>
            <p className="text-sm text-gray-600">Crear, Listar, Editar y Eliminar Contenidos.</p>
          </a>
          <a href="/reportes" className="card hover:shadow-md transition text-center">
            <h2 className="text-xl font-semibold">Reportes Admin</h2>
            <p className="text-sm text-gray-600">Ejecutar las 5 consultas obligatorias.</p>
          </a>
        </div>
      </div>
    </div>
  );
}