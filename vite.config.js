import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
    base: "/",
    plugins: [react()],
    preview: {
        port: 5173,
        strictPort: true,
    },
    server: {
        port: 5173,
        strictPort: true,
        host: '0.0.0.0',  // Esto permite que el servidor se escuche en todas las interfaces de red
        origin: "http://localhost:5173", // Usa localhost en lugar de 0.0.0.0
        cors: true, // Habilita CORS en el servidor de desarrollo de Vite
        proxy: {
            '/api': {
                target: 'https://api.kumpels.com.co', // Tu backend
                // target: 'http://localhost:3000.com', // Tu backend
                changeOrigin: true,
                secure: true, // Si estás usando HTTPS
                rewrite: (path) => path.replace(/^\/api/, '')
            }
        }
    },
});