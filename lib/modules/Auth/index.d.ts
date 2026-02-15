import { getAuthKeyGrant } from "./AuthKey.js";
import { getEncryptionInfo } from "./Encryption.js";
export declare const METHODS: {
    getAuthKeyGrant: typeof getAuthKeyGrant;
    getEncryptionInfo: typeof getEncryptionInfo;
};
export declare const KEY = "Auth";
export declare const ALIAS_KEY = "au";
export type TMethods = typeof METHODS;
