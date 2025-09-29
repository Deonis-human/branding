// @ts-ignore
import fs from 'node:fs'
import chalk from 'chalk';
// @ts-ignore
import path from "node:path";
import { mjmlWatch } from './utils';

export default function () {
    return {
        name: 'hh-serve-transform',
        apply: 'serve',
        transformIndexHtml(html) {
            //@TODO тут накинуть стилей для обертки как в HH
            // почитать доку можно тут https://vitejs.dev/guide/api-plugin.html
            // console.warn(html)
            return html
        },
        configureServer(server) {
            //@TODO handle dev port
            let endLocation = ""
            const port = server.config.server.port
            const toAbsolute = (p: string) => path.resolve(__dirname, p)

            const projectPath = toAbsolute(server.config.root)

            if (fs.existsSync(`${projectPath}/bs/index.html`)) {
                endLocation = "/bs/index.html"
                console.log(`${chalk.blue('->')} Брендированная страница: http://localhost:${port}/bs/index.html`)
            }

            if (fs.existsSync(`${projectPath}/bv/index.html`)) {
                endLocation = "/bv/index.html"
                console.log(`${chalk.blue('->')} Брендированная вакансия: http://localhost:${port}/bv/index.html`)
            }


            if (fs.existsSync(`${projectPath}/bp/index.mjml`)) {
                endLocation = "/bp/index.html"
                mjmlWatch(projectPath);
                console.log(`${chalk.blue('->')} Брендированное письмо: http://localhost:${port}/bp/index.html`)
            }

            server.middlewares.use((req, res, next) => {
                if (req.url === '/') {
                    res.statusCode = 307;
                    res.setHeader('Location', `${endLocation}`);
                    res.setHeader('Content-Length', '0');
                    res.end();
                } else {
                    return next()
                }
            })

        }
    }
}
