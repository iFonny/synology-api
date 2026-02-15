import { getSystemStatus, getSystemInfo, getSystemStorageInfo, getSystemHealth, getSystemUtilization } from "./System.js";
import { getUserList, getUserInfo } from "./User.js";
export declare const METHODS: {
    getSystemStorageInfo: typeof getSystemStorageInfo;
    getSystemHealth: typeof getSystemHealth;
    getSystemUtilization: typeof getSystemUtilization;
    getSystemInfo: typeof getSystemInfo;
    getSystemStatus: typeof getSystemStatus;
    getUserList: typeof getUserList;
    getUserInfo: typeof getUserInfo;
};
export declare const KEY = "Core";
export declare const ALIAS_KEY = "co";
export type TMethods = typeof METHODS;
