import {defineConfig} from 'vite'
import * as path from 'node:path';
import HHBildPlugin from "./build-utils/hh-build-plugin"
import HHServePlugin from "./build-utils/hh-serve-plugin"
import {getProjectFiles, getProjectFolder} from "./build-utils/utils";
import HHPrebuildPlugin from "./build-utils/hh-prebuild-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    root: getProjectFolder(),
    logLevel: "warn",
    server: {
        host: '0.0.0.0',
        port: 5173
    },
    resolve: {
        alias: {
            '@': path.resolve(__dirname, 'src'),
            '@cases': path.resolve(__dirname, 'build-utils/cases'),
        }
    },
    plugins: [
        //@ts-ignore
        HHPrebuildPlugin(),
        //@ts-ignore
        HHServePlugin(),
        //@ts-ignore
        HHBildPlugin(),
    ],
    build: {
        modulePreload: {
            polyfill: false
        },
        rollupOptions: {
            treeshake: false,
            output: {
                entryFileNames: `[name].js`,
                chunkFileNames: `[name].js`,
                assetFileNames: `[name].[ext]`
            },
            input : getProjectFiles(),

        },
        minify: false
    },
})