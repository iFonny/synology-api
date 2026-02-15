import * as AudioStation from "./AudioStation/index.js";
import * as FileStation from "./FileStation/index.rn.js";
import * as VideoStation from "./VideoStation/index.js";
import * as Auth from "./Auth/index.js";
import * as Core from "./Core/index.js";
import * as Docker from "./Docker/index.js";
type EnumFromArray<T extends string[]> = {
    [K in T[number]]: K;
};
export declare const SynologyApiModules: (typeof AudioStation | typeof FileStation | typeof VideoStation | typeof Auth | typeof Core | typeof Docker)[];
export declare const SynologyApiKeys: any[];
export declare const SynologyApiKeysMap: EnumFromArray<typeof SynologyApiKeys>;
export declare const SynologyApiMethods: {};
export declare class RnBaseModuleSynologyApi {
    [AudioStation.KEY]: AudioStation.TMethods;
    [AudioStation.ALIAS_KEY]: AudioStation.TMethods;
    [FileStation.KEY]: FileStation.TMethods;
    [FileStation.ALIAS_KEY]: FileStation.TMethods;
    [VideoStation.KEY]: VideoStation.TMethods;
    [VideoStation.ALIAS_KEY]: VideoStation.TMethods;
    [Auth.KEY]: Auth.TMethods;
    [Auth.ALIAS_KEY]: Auth.TMethods;
    [Core.KEY]: Core.TMethods;
    [Core.ALIAS_KEY]: Core.TMethods;
    [Docker.KEY]: Docker.TMethods;
    [Docker.ALIAS_KEY]: Docker.TMethods;
    constructor();
}
export {};
