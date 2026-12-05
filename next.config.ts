import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera la carpeta 'out' con HTML, CSS, JS y estáticos puros
  output: "export",

  // Genera rutas como /ruta/index.html (evita errores 404 en servidores estáticos/Apache)
  trailingSlash: true,

  // Obligatorio en exportación estática porque no hay servidor Node para optimizar imágenes
  images: {
    unoptimized: true,
  },
};

export default nextConfig;