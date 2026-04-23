import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
    const appUrl = process.env.APP_URL || 'http://localhost';
    let appHost = 'localhost';

    try {
        appHost = new URL(appUrl).hostname;
    } catch {
        appHost = appUrl.replace(/^https?:\/\//, '').split(':')[0] || 'localhost';
    }

    const devServerHost = process.env.VITE_DEV_SERVER_HOST || appHost;
    const devServerUrl = `http://${devServerHost}:5173`;

    return {
        server: {
            host: '0.0.0.0',
            port: 5173,
            strictPort: true,
            cors: true,
            hmr: {
                host: devServerHost,
                clientPort: 5173,
                protocol: 'ws',
            },
            origin: devServerUrl,
        },
        plugins: [
            laravel({
                input: 'resources/js/app.jsx',
                refresh: true,
            }),
            react(),
        ],
    };
});
