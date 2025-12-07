import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: 'Gestión de Streaming (DDA)',
  description: 'CRUD y Reportes de Usuarios, Contenidos y Reproducciones',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {/* CAMBIO DE ESTILO A TEAL-600 */}
        <nav className="bg-teal-600 text-white p-4"> 
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/" className="text-xl font-bold hover:text-gray-200">
              STREAM-DDA
            </Link>
            <div className="space-x-4">
              <Link href="/usuarios" className="hover:text-gray-200">
                Usuarios
              </Link>
              <Link href="/contenidos" className="hover:text-gray-200">
                Contenidos
              </Link>
              <Link href="/reproducciones" className="hover:text-gray-200">
                Reproducciones
              </Link>
              <Link href="/reportes" className="hover:text-gray-200">
                Reportes
              </Link>
            </div>
          </div>
        </nav>
        <main className="min-h-screen p-6">{children}</main>
      </body>
    </html>
  );
}