import path from 'node:path';
import { fileURLToPath } from 'node:url';
import fs from "node:fs";
import chalk from "chalk";

const params = {}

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

const parseParams = () => {
  process.argv.slice(2).map(el => {
    const [key, value] = el.split(":")
    params[key] = value
  })
}

const validateParams = () => {
  if (!params.name) {
    throw new Error("Не передан параметр названия проекта")
  }

  if (params.only && !["bs", "bv", "bp"].includes(params.only)) {
    throw new Error("Неверный параметр only, допустимые значения bs, bv, bp")
  }
}

const validateProjectExist = (name) => {
  const exist = getProjectFolderRec(name)
  if (exist) {
    throw new Error(`Проект ${name}, уже существует по пути ${toAbsolute(exist)}`)
  }
}

const validateFolderExist = (path) => {
  if (fs.existsSync(path)) {
    throw new Error(`Директория ${path}, уже существует`)
  }
}

try {
  parseParams()
  validateParams()

  const toAbsoluteProjectNow = (name) => {
    const current = new Date()
    let month = (current.getMonth() + 1).toString(); // getMonth() возвращает значение от 0 до 11, поэтому добавляем 1
    month = month.padStart(2, '0');
    return path.resolve(__dirname + `/../src/projects/${current.getFullYear()}/${month}`, name)
  }

  const emptyProjectPath = toAbsolute("./empty-project")
  const projectPath = toAbsoluteProjectNow(params.name)

  validateProjectExist(params.name)
  validateFolderExist(projectPath)

  if (params.only) {
    fs.cpSync(`${emptyProjectPath}/${params.only}`, `${projectPath}/${params.only}`, {recursive: true});
  } else {
    fs.cpSync(emptyProjectPath, projectPath, {recursive: true});
  }

  console.warn(chalk.green(`Проект ${params.name} создан: ${projectPath}, не забудьте добавить его в git`))
  console.warn(chalk.blue(`-> Запустить среду разработки: `), `npx cross-env PROJECT=${params.name} npx vite`)
  console.warn(chalk.blue(`-> Запустить сборку для hh.ru: `), `npx cross-env PROJECT=${params.name} npm run build`)
} catch (err) {
  console.warn(chalk.red(`[HH:create-project-error]: ${err.message}`))
}
