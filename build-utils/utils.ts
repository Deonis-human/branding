import chalk from "chalk";
// @ts-ignore
import fs from "node:fs";
// @ts-ignore
import path from 'node:path'
import { exec } from 'child_process';

export const getProjectName = (): string | undefined => {
    if (process.env.PROJECT) {
        return process.env.PROJECT
    }
    // if (process.argv.length) {
    //     return process.argv[2].replace('--', '');
    // } 
    else {
        console.error(chalk.red('[HH:error] Не передан параметр названия проекта'))
    }
}

export const getProjectFolder = (): string | undefined => {
    return getProjectFolderRec(getProjectName())
}

export const getProjectFolderRec = (name, dir = './src/projects'): string | undefined => {
    const entries = fs.readdirSync(dir, { withFileTypes: true });

    for (let entry of entries) {
        if (entry.isDirectory()) {
            const subdir = path.join(dir, entry.name);

            if (entry.name === name) {
                return subdir;
            }

            const foundDir = getProjectFolderRec(getProjectName(), subdir);

            if (foundDir) {
                return foundDir;
            }
        }
    }

    return undefined;
};

export const getProjectFiles = () => {
    const toAbsolute = (p: string) => path.resolve(__dirname + "/../", p)

    const projectPath = toAbsolute(getProjectFolder())
    const projectFiles = {}

    if (fs.existsSync(`${projectPath}/bs/index.html`)) {
        projectFiles["bs"] = projectPath + "/bs/index.html"
    }

    if (fs.existsSync(`${projectPath}/bv/index.html`)) {
        projectFiles["bv"] = projectPath + "/bv/index.html"
    }

    if (fs.existsSync(`${projectPath}/bp/index.mjml`)) {
        projectFiles["bp"] = projectPath + "/bp/index.html"
    }

    if (!Object.entries(projectFiles).length) {
        throw new Error(`[HH:error] Не найден .html файл по следующим критериям ${getProjectFolder()}/(bs|bv)/index.html`)
    }

    return projectFiles
}

export const mjmlWatch = (projectPath: string) => {
    exec(`mjml --watch ${projectPath}/bp/index.mjml -o ${projectPath}/bp/index.html`, (err, stdout, stderr) => {
        if (err) {
            return;
        }
        // the *entire* stdout and stderr (buffered)
        console.log(`stdout: ${stdout}`);
        console.log(`stderr: ${stderr}`);
    })
}
