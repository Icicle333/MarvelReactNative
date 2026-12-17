import { defineConfig } from "vite";
import react from '@vitejs/plugin-react';
import reactNativeWeb from "vite-plugin-react-native-web";

export default defineConfig({
    base: '/MarvelReactNative/',
    define: {
        global: 'window'
    },
    plugins: [react(), reactNativeWeb()]
});