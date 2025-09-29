// @ts-ignore
import path from 'node:path';
import { fileURLToPath } from 'node:url';
// @ts-ignore
import fs from "node:fs";
import chalk from "chalk";
import { build } from 'vite'
import HHPrebuildPlugin from "./hh-prebuild-plugin.js";
import HHServePlugin from "./hh-serve-plugin.js";
import HHBildPlugin from "./hh-build-plugin.js";

// @ts-ignore
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const toAbsolute = (name) => path.resolve(__dirname, name)

const getProjectFolderRec = (name, dir = '../src/projects') => {
    const entries = fs.readdirSync(toAbsolute(dir), { withFileTypes: true });

    for (let entry of entries) {
        if (entry.isDirectory()) {
            const subdir = path.join(dir, entry.name);

            if (entry.name === name) {
                return subdir;
            }

            const foundDir = getProjectFolderRec(name, subdir);

            if (foundDir) {
                return foundDir;
            }
        }
    }

    return undefined;
};

export const getProjectName = () => {
    if (process.env.PROJECT) {
        return process.env.PROJECT
    } else {
        console.error(chalk.red('[HH:error] Не передан параметр названия проекта'))
    }
}

const buildFiles = async () => {
    try {
        const projectPath = toAbsolute(getProjectFolderRec(getProjectName()))


        let folders: {name: string, path: string}[] = []

        if (fs.existsSync(`${projectPath}/bs/index.html`)) {
            folders.push({name: 'bs', path: `${projectPath}/bs`})
        }

        if (fs.existsSync(`${projectPath}/bv/index.html`)) {
            folders.push({name: 'bv', path: `${projectPath}/bv`})
        }

        for (const folder of folders) {
            await build({
                root: folder.path,
                logLevel: "warn",
                resolve: {
                    alias: {
                        '@': path.resolve(__dirname, '../src'),
                        '@cases': path.resolve(__dirname, './cases'),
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
                        input : {[folder.name]: `${folder.path}/index.html`},

                    },
                    minify: false
                },
            })
        }
    } catch (e) {
        console.warn(chalk.red(`[HH:build.ts - Ошибка сборки]: ${e.message}`))
    }
}

buildFiles()

