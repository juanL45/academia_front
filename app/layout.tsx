import { QueryProvider } from '@/providers/QueryProvider';
import { AuthProvider } from '@/context/AuthContext';
import { Navbar } from '@/components/layout/Navbar';
import "./globals.css";



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-[url('/fondo.png')] bg-cover bg-center bg-fixed bg-no-repeat">
        <QueryProvider>
          <AuthProvider>
            <Navbar/>            
            {children}
            </AuthProvider>
        </QueryProvider>
      </body>
    </html>
  );
}