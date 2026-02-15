export function applyMixins(target, baseClasses) {
    baseClasses.forEach(baseClass => {
        Object.getOwnPropertyNames(baseClass.prototype).forEach(name => {
            target.prototype[name] = baseClass.prototype[name];
        });
    });
}
