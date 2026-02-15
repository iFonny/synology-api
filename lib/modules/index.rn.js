var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
import * as AudioStation from "./AudioStation/index.js";
import * as FileStation from "./FileStation/index.rn.js";
import * as VideoStation from "./VideoStation/index.js";
import * as Auth from "./Auth/index.js";
import * as Core from "./Core/index.js";
import * as Docker from "./Docker/index.js";
import { BindMethods } from "../decorators/index.js";
export const SynologyApiModules = [FileStation, AudioStation, VideoStation, Auth, Core, Docker];
export const SynologyApiKeys = SynologyApiModules.reduce((acc, module) => {
    acc = { ...acc, [module.KEY]: module.KEY, [module.ALIAS_KEY]: module.ALIAS_KEY };
    return acc;
}, []);
export const SynologyApiKeysMap = SynologyApiModules.reduce((acc, module) => {
    acc[module.KEY] = module.KEY;
    acc[module.ALIAS_KEY] = module.ALIAS_KEY;
    return acc;
}, {});
export const SynologyApiMethods = SynologyApiModules.reduce((acc, module) => {
    acc[module.KEY] = module.METHODS;
    acc[module.ALIAS_KEY] = module.METHODS;
    return acc;
}, {});
let RnBaseModuleSynologyApi = (() => {
    let _classDecorators = [BindMethods(SynologyApiMethods)];
    let _classDescriptor;
    let _classExtraInitializers = [];
    let _classThis;
    var RnBaseModuleSynologyApi = class {
        static { _classThis = this; }
        static { AudioStation.KEY, AudioStation.ALIAS_KEY, FileStation.KEY, FileStation.ALIAS_KEY, VideoStation.KEY, VideoStation.ALIAS_KEY, Auth.KEY, Auth.ALIAS_KEY, Core.KEY, Core.ALIAS_KEY, Docker.KEY, Docker.ALIAS_KEY; }
        static {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
            RnBaseModuleSynologyApi = _classThis = _classDescriptor.value;
            if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
            __runInitializers(_classThis, _classExtraInitializers);
        }
        constructor() { }
    };
    return RnBaseModuleSynologyApi = _classThis;
})();
export { RnBaseModuleSynologyApi };
