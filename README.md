# Obligatorio 2 - DDA: Frontend (Next.js / React)

Este repositorio contiene la aplicación de administración web, también conocida como Dashboard Administrativo, desarrollada en Next.js para consumir la API REST del Backend de Spring Boot (Java).

## Integrantes del Equipo
* Lucia Garcia
* Florencia Poses

## 🛠️ Tecnologías Utilizadas
* Framework Principal: **Next.js** (React)
* Lenguaje: JavaScript / JSX
* Estilos: Tailwind CSS
* Comunicación API: La aplicación espera que el servidor de Spring Boot esté corriendo en el puerto `http://localhost:5000`.

## 📋 Funcionalidades del Dashboard
La aplicación permite al usuario administrador gestionar la plataforma de streaming y ejecutar los reportes obligatorios:

1.  **Usuarios (CRUD):** Gestión completa de usuarios Estándar y Premium (Alta, Baja y Modificación), incluyendo el manejo del campo `fechaInicioMembresiaPremium`/editar/page.jsx].
2.  **Contenidos (CRUD):** Gestión completa de Películas y Series (Alta, Baja y Modificación) con todos los atributos requeridos (título, duración, precio, tipo de oferta, etc.)/editar/page.jsx].
3.  **Reproducciones:** Listado del historial completo de reproducciones registradas.
4.  **Reportes:** Interfaz dedicada que permite ingresar parámetros y ejecutar las 5 consultas obligatorias del administrador, incluyendo la prueba de la lógica de descuento Premium.

## ⚙️ Configuración y Ejecución

### **Requisito Previo**
El servidor de **Backend (Spring Boot) debe estar activo** y escuchando en el puerto `5000`.

### 1. Instalación de Dependencias

```bash
# Navega a la carpeta del proyecto Frontend
cd WebObligatorioDDA\ resumido/ 

# Instala todas las dependencias de Node.js
npm install