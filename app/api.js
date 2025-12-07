const API_BASE_URL = "http://localhost:5000"; 

async function request(path, options = {}) {
  const headers = { ...options.headers };
  if (options.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorMessage = await response.text().catch(() => response.statusText);
    throw new Error(errorMessage || "Error en la peticion");
  }

  const contentType = response.headers.get("content-type") || "";
  if (contentType.includes("application/json") || contentType.includes("application/json;charset=UTF-8")) {
    return response.json();
  }
  if (contentType.includes("text/plain") || response.status === 200) {
      return response.text();
  }
  return response;
}

// --------------------------------------------------------------------
// USUARIOS (Endpoints CRUD y Reportes)
// --------------------------------------------------------------------
const obtenerUsuarios = () => request("/Usuario/getAll");
const obtenerUsuario = (id) => request(`/Usuario/getUsuario/${id}`); 
const crearUsuarioEstandar = (datos) =>
  request("/Usuario/postUsuario", { method: "POST", body: JSON.stringify(datos) });
const crearUsuarioPremium = (datos) =>
  request("/Usuario/postUsuarioPremium", { method: "POST", body: JSON.stringify(datos) });
const modificarUsuario = (id, datos) => 
  request(`/Usuario/updateUsuario/${id}`, { method: "PUT", body: JSON.stringify(datos) });
const modificarUsuarioPremium = (id, datos) => // <-- Lógica Premium
  request(`/Usuario/updateUsuarioPremium/${id}`, { method: "PUT", body: JSON.stringify(datos) });
const eliminarUsuario = (id) => 
  request(`/Usuario/deleteUsuario/${id}`, { method: "DELETE" });

const getUsuariosPorFecha = (fecha) => request(`/Usuario/listarPorFecha?fecha=${fecha}`); 
const getReproduccionesPorUsuario = (usuarioId) => request(`/Usuario/reproducciones/${usuarioId}`); 


// --------------------------------------------------------------------
// CONTENIDOS (Endpoints CRUD y Reportes)
// --------------------------------------------------------------------
const obtenerContenidos = () => request("/Contenido/getAll");
const obtenerContenido = (codigo) => request(`/Contenido/getContenido/${codigo}`); 
const crearContenido = (datos) => 
  request("/Contenido/postContenido", { method: "POST", body: JSON.stringify(datos) });
const modificarContenido = (codigo, datos) =>
  request(`/Contenido/updateContenido/${codigo}`, { method: "PUT", body: JSON.stringify(datos) });
const eliminarContenido = (codigo) => 
  request(`/Contenido/deleteContenido/${codigo}`, { method: "DELETE" });

const getContenidosMasDeN = (n) => request(`/Contenido/reporte/masReproducciones?n=${n}`); 
const getPromedioCalificaciones = (codigo) => request(`/Contenido/reporte/calificacionPromedio/${codigo}`); 
const getContenidosReproducidosEnFecha = (fecha) => request(`/Contenido/reporte/reproducidosEnFecha?fecha=${fecha}`);
const getPrecioPersonalizado = (codigoContenido, usuarioId) => request(`/Contenido/precio/${codigoContenido}?usuarioId=${usuarioId}`);


// --------------------------------------------------------------------
// REPRODUCCIONES
// --------------------------------------------------------------------
const obtenerReproducciones = () => request("/Reproduccion/getAll");

export { 
  obtenerUsuarios,
  obtenerUsuario, 
  crearUsuarioEstandar, 
  crearUsuarioPremium,
  modificarUsuario, 
  modificarUsuarioPremium, 
  eliminarUsuario, 
  
  obtenerContenidos, 
  obtenerContenido, 
  crearContenido,
  modificarContenido, 
  eliminarContenido, 
  
  obtenerReproducciones,
  getContenidosMasDeN,
  getUsuariosPorFecha,
  getReproduccionesPorUsuario,
  getPromedioCalificaciones,
  getContenidosReproducidosEnFecha,
  getPrecioPersonalizado
};