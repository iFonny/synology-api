import { getSystemStatus, getSystemInfo, getSystemStorageInfo, getSystemHealth, getSystemUtilization, } from "./System.js";
import { getUserList, getUserInfo } from "./User.js";
// methods
export const METHODS = {
    getSystemStorageInfo,
    getSystemHealth,
    getSystemUtilization,
    getSystemInfo,
    getSystemStatus,
    getUserList,
    getUserInfo,
};
// name space
export const KEY = "Core";
export const ALIAS_KEY = "co";
