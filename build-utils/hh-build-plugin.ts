import * as cheerio from "cheerio";
import Uglify from "uglify-js";
import {viteSingleFile} from "vite-plugin-singlefile";

const SinngleFilePlgin = viteSingleFile({
  removeViteModuleLoader: true,
});

export default function () {
  return {
    name: "html-transform",
    apply: "build",
    enforce: "post",
    async generateBundle(_, bundle) {
      //@ts-ignore
      SinngleFilePlgin.generateBundle(_, bundle);

      const htmlFiles = Object.keys(bundle).filter((i) => i.endsWith(".html"));

      const contentPrecompile = (content) => {
        return content.replace(/(<img[\s\S]*?)>/g, "$1 />").replace(/(<br[\s\S]*?)>/g, "$1 />");
      };

      for (const name of htmlFiles) {
        const htmlChunk = bundle[name];
        htmlChunk.source = extract(contentPrecompile(htmlChunk.source));
      }
    },
  };
}

/**
 * Сборка и оптимизация HTML файлов для HH.ru
 * @param htmlSource - исходный html текстом
 */
const extract = (htmlSource: string) => {
  try {
    let [style, body, script] = [
      extractStyles(htmlSource),
      transformBody(htmlSource),
      minifyScripts(extractScripts(htmlSource)),
    ];

    return toResult(style, body, script);
  } catch (err) {
    if (err instanceof HHBuildError) {
      throw err;
    } else {
      throw new HHBuildError(`Необработанная ошибка: ${err.message}`);
    }
  }
};

// Extractors
const extractStyles = (htmlSource: string) => {
  const style = /<style>([\s\S]*?)<\/style>/g.exec(htmlSource);
  if (!style?.length) throw new HHBuildError("Не найдены стили");
  return style[1];
};

const extractScripts = (htmlSource: string) => {
  let script = /<script type="module" crossorigin>([\s\S]*?)<\/script>/g.exec(htmlSource);
  if (!script.length) throw new HHBuildError("Не найдены скрипты");
  return script[1];
};

const minifyScripts = (scriptSting: string) => {
  const splitIndex = scriptSting.indexOf("/*! SOURCE **/");
  const codeBefore = scriptSting.substring(0, splitIndex);
  const codeAfter = scriptSting.substring(splitIndex);

  let result = Uglify.minify(codeBefore, {
    mangle: false,
  });

  if (result.error) {
    throw new HHBuildError(`Ошибка минификации, ${result.error}`);
  } else {
    return result.code + "\n" + codeAfter;
  }
};

// Utils
const transformBody = (html: string) => {
  const $ = cheerio.load(html, {xmlMode: true, decodeEntities: false});
  let body = $("body");
  if (body.length === 0) throw new Error("Не найдено тело");

  const vacancyDescription = $(".l-paddings");
  if (vacancyDescription.length) {
    vacancyDescription.replaceWith("<hht:vacancy-description></hht:vacancy-description>");
  }

  return body
    .html()
    .replace(/ /g, "&#160;")
    .replace(/&nbsp;/g, "&#160;");
};

const currentData = () => {
  return new Intl.DateTimeFormat("ru-RU").format(new Date());
};

const toResult = (style: string, body: string, script: string) => {
  const data: string = currentData();
  return `
<style>/*${data}-hh-team-007*/${style}</style>
<div>${body}</div>
<script>
//<![CDATA[
${script}
//]]>
</script>
`.trim();
};

// ERRORS
class HHBuildError extends Error {
  constructor(message: string) {
    super("HH:build " + message);
  }
}
