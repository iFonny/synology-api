import { METHODS as BASE_METHODS } from "./index.base.js";
import { uploadFile } from "./Upload.rn.js";
export const METHODS = {
    ...BASE_METHODS,
    uploadFile,
};
// name space
export const KEY = "FileStation";
export const ALIAS_KEY = "fs";
