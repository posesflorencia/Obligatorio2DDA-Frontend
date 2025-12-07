'use client';

import { useState } from 'react';
import { 
  getContenidosMasDeN,
  getUsuariosPorFecha,
  getReproduccionesPorUsuario,
  getPromedioCalificaciones,
  getContenidosReproducidosEnFecha,
  getPrecioPersonalizado
} from '../api'; 

// Datos de prueba basados en los datos que me pasaste:
const DEFAULT_TEST_DATA = {
    nReproducciones: 4, 
    fechaRegistro: '2025-01-01', 
    usuarioReproduccionId: 2, 
    contenidoPromedioCodigo: 2, 
    fechaReproduccion: '2025-03-20',
    precioContenidoCodigo: 2, // "La Última Frontera" (10.99)
    precioUsuarioId: 2 // Juan Pérez (Premium)
};

// Componente para agrupar visualmente cada reporte
const ReportCard = ({ title, endpoint, children }) => (
    <div className="card space-y-4">
        <h2 className="text-xl font-semibold text-blue-700">{title}</h2>
        <p className="text-sm text-gray-500 border-b pb-2">Endpoint: {endpoint}</p>
        {children}
    </div>
);

export default function ReportesPage() {
    const [data, setData] = useState(DEFAULT_TEST_DATA);
    const [results, setResults] = useState({});
    const [loading, setLoading] = useState({});

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const runReport = async (reportName, apiCall, ...args) => {
        setLoading(prev => ({ ...prev, [reportName]: true }));
        setResults(prev => ({ ...prev, [reportName]: null, [`${reportName}Error`]: null }));

        try {
            const result = await apiCall(...args);
            // Intenta parsear a JSON si es una respuesta de lista, sino, lo deja como string/number
            let parsedResult = result;
            try {
                if (typeof result === 'string' && (result.startsWith('[') || result.startsWith('{'))) {
                    parsedResult = JSON.parse(result);
                } else if (typeof result === 'string' && !isNaN(parseFloat(result))) {
                    parsedResult = parseFloat(result);
                }
            } catch (e) {
                // No es JSON, se queda como string.
            }
            
            setResults(prev => ({ ...prev, [reportName]: parsedResult }));
        } catch (err) {
            setResults(prev => ({ 
                ...prev, 
                [`${reportName}Error`]: (err.message || "Error desconocido").replace("Error: ", "") 
            }));
        } finally {
            setLoading(prev => ({ ...prev, [reportName]: false }));
        }
    };
    
    // Helper para mostrar el resultado, ya sea texto o JSON
    const renderResult = (reportName) => {
        const result = results[reportName];
        const error = results[`${reportName}Error`];
        
        if (loading[reportName]) return <p className="text-yellow-600">Cargando reporte...</p>;
        if (error) return <p className="text-red-600 font-medium">Error: {error}</p>;
        
        // La verificación explícita de null/undefined evita el TypeError
        if (result === null || result === undefined) return <p className="text-gray-500">Presiona 'Ejecutar' para ver el resultado.</p>;

        // Si es string o número (como los promedios o precios)
        if (typeof result === 'string' || typeof result === 'number') {
            return <pre className="bg-gray-100 p-3 rounded text-sm whitespace-pre-wrap">{result}</pre>;
        }
        
        // Si es un array de objetos (listas de Usuarios/Contenidos/Reproducciones)
        return (
            <div className="text-sm space-y-2">
                <p className="font-semibold">Resultados ({result.length} elementos):</p>
                <pre className="bg-gray-100 p-3 rounded overflow-x-auto h-40">
                    {JSON.stringify(result, null, 2)}
                </pre>
            </div>
        );
    };

    return (
        <div className="container mx-auto p-6 space-y-8">
            <h1 className="text-3xl font-bold">Panel de Reportes del Administrador</h1>
            <p className="text-gray-600">Estas consultas prueban los 5 reportes obligatorios y la lógica de negocio implementada en Spring Boot.</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                {/* Reporte A: Contenidos con más de N reproducciones */}
                <ReportCard title="1. (a) Contenidos con más de N Reproducciones" endpoint="/Contenido/reporte/masReproducciones?n=X">
                    <div className="flex items-center space-x-2">
                        <label>N (mínimo):</label>
                        <input
                            type="number"
                            name="nReproducciones"
                            className="input w-20"
                            value={data.nReproducciones}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => runReport('reporteA', getContenidosMasDeN, data.nReproducciones)}
                            disabled={loading.reporteA}
                        >
                            Ejecutar
                        </button>
                    </div>
                    {renderResult('reporteA')}
                </ReportCard>

                {/* Reporte B: Usuarios por Fecha de Registro */}
                <ReportCard title="2. (b) Usuarios por Fecha de Registro" endpoint="/Usuario/listarPorFecha?fecha=YYYY-MM-DD">
                    <div className="flex items-center space-x-2">
                        <label>Fecha:</label>
                        <input
                            type="text"
                            name="fechaRegistro"
                            className="input w-36"
                            value={data.fechaRegistro}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => runReport('reporteB', getUsuariosPorFecha, data.fechaRegistro)}
                            disabled={loading.reporteB}
                        >
                            Ejecutar
                        </button>
                    </div>
                    {renderResult('reporteB')}
                </ReportCard>

                {/* Reporte C: Reproducciones por Usuario */}
                <ReportCard title="3. (c) Reproducciones de Usuario" endpoint="/Usuario/reproducciones/{usuarioId}">
                    <div className="flex items-center space-x-2">
                        <label>ID Usuario:</label>
                        <input
                            type="number"
                            name="usuarioReproduccionId"
                            className="input w-20"
                            value={data.usuarioReproduccionId}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => runReport('reporteC', getReproduccionesPorUsuario, data.usuarioReproduccionId)}
                            disabled={loading.reporteC}
                        >
                            Ejecutar
                        </button>
                    </div>
                    {renderResult('reporteC')}
                </ReportCard>

                {/* Reporte D: Promedio de Calificaciones */}
                <ReportCard title="4. (d) Promedio de Calificaciones" endpoint="/Contenido/reporte/calificacionPromedio/{codigo}">
                    <div className="flex items-center space-x-2">
                        <label>Cód. Contenido:</label>
                        <input
                            type="number"
                            name="contenidoPromedioCodigo"
                            className="input w-20"
                            value={data.contenidoPromedioCodigo}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => runReport('reporteD', getPromedioCalificaciones, data.contenidoPromedioCodigo)}
                            disabled={loading.reporteD}
                        >
                            Ejecutar
                        </button>
                    </div>
                    {renderResult('reporteD')}
                </ReportCard>

                {/* Reporte E: Contenidos Reproducidos en una Fecha */}
                <ReportCard title="5. (e) Contenidos Reproducidos en Fecha" endpoint="/Contenido/reporte/reproducidosEnFecha?fecha=YYYY-MM-DD">
                    <div className="flex items-center space-x-2">
                        <label>Fecha (YYYY-MM-DD):</label>
                        <input
                            type="text"
                            name="fechaReproduccion"
                            className="input w-36"
                            value={data.fechaReproduccion}
                            onChange={handleInputChange}
                        />
                        <button
                            className="btn btn-primary"
                            onClick={() => runReport('reporteE', getContenidosReproducidosEnFecha, data.fechaReproduccion)}
                            disabled={loading.reporteE}
                        >
                            Ejecutar
                        </button>
                    </div>
                    {renderResult('reporteE')}
                </ReportCard>
                
                 {/* Lógica Extra: Precio Personalizado (para probar descuento Premium) */}
                <ReportCard title="[EXTRA] Precio con Descuento (Lógica Premium)" endpoint="/Contenido/precio/{codigoContenido}?usuarioId=X">
                    <p className="text-xs text-red-500">Prueba la regla del 20% de descuento Premium (Usuario 2).</p>
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <label>Cód. Contenido (pago, ej. 2):</label>
                            <input
                                type="number"
                                name="precioContenidoCodigo"
                                className="input w-20"
                                value={data.precioContenidoCodigo}
                                onChange={handleInputChange}
                            />
                        </div>
                         <div className="flex items-center space-x-2">
                            <label>ID Usuario (1=Estándar, 2=Premium):</label>
                            <input
                                type="number"
                                name="precioUsuarioId"
                                className="input w-20"
                                value={data.precioUsuarioId}
                                onChange={handleInputChange}
                            />
                            <button
                                className="btn btn-primary"
                                onClick={() => runReport('reporteF', getPrecioPersonalizado, data.precioContenidoCodigo, data.precioUsuarioId)}
                                disabled={loading.reporteF}
                            >
                                Ejecutar
                            </button>
                        </div>
                    </div>
                    {renderResult('reporteF')}
                </ReportCard>

            </div>
        </div>
    );
}