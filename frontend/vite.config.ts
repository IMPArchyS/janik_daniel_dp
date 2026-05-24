import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import VueDevTools from 'vite-plugin-vue-devtools';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
    plugins: [vue(), VueDevTools()],
    optimizeDeps: {
        exclude: ['@babylonjs/core', '@babylonjs/loaders'],
    },
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    server: {
        hmr: true,
        // host: '0.0.0.0',
        // port: 5173,
        // allowedHosts: ['node124.webte.fei.stuba.sk'],
        // hmr: {
        //     protocol: 'wss',
        //     host: 'node124.webte.fei.stuba.sk',
        //     clientPort: 443,
        // },
        watch: {
            usePolling: true,
        },
    },
});
