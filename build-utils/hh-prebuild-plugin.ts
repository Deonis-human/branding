export default () => {
    return {
        apply: 'build',
        enforce: 'pre',
        name: 'add-source-comment',
        transform(code, id) {
            if (!/\.js$/.test(id) || /node_modules/.test(id) || id === 'commonjsHelpers.js') return;

            const importRegex = /(import .*\n)+/g;
            if (importRegex.test(code)) {
                return code.replace(importRegex, `$&/*! SOURCE **/\n`);
            }
        }
    }
};