// bind methods to  context
function methodsBundler(cxt, methods) {
    const output = {};
    for (const key in methods) {
        output[key] = methods[key].bind(cxt);
    }
    return output;
}
/**
 * bind methods to BaseSynologyApi prototype
 * @param source
 */
export function BindMethods(source) {
    return function (target) {
        const modulesKeys = Object.getOwnPropertyNames(source);
        modulesKeys.forEach((moduleName) => {
            const methods = source[moduleName];
            const descriptor = {
                configurable: false,
                enumerable: true,
                get() {
                    return methodsBundler(this, methods);
                },
                set() { },
            };
            Object.defineProperty(target.prototype, moduleName, descriptor);
        });
    };
}
