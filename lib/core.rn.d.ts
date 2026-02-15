import { AxiosRequestConfig } from "axios";
import { RnBaseModuleSynologyApi } from "./modules/index.rn.js";
import { QuickConnectServerType } from "./types/index.js";
export interface SynologyApiOptions {
    server: string;
    username: string;
    password: string;
    quickConnectServerType?: QuickConnectServerType;
}
export interface SynologyApiInfoData {
    maxVersion: number;
    minVersion: number;
    path: string;
    requestFormat?: string;
}
export interface SynologyApiAuthInfo {
    sid: string;
    did: number;
    is_portal_port: boolean;
    synotoken: string;
}
export declare class RnSynologyApi extends RnBaseModuleSynologyApi {
    server: string;
    username: string;
    password: string;
    baseUrl: string;
    isConnecting: boolean;
    quickConnectServerType?: QuickConnectServerType;
    private authInfo;
    private apiInfo;
    constructor(options: SynologyApiOptions);
    connect(): Promise<boolean>;
    disconnect(): Promise<boolean>;
    private _getApiInfo;
    protected getApiInfoByName(apiName: string): SynologyApiInfoData;
    hasApi(apiName: string): any;
    getApiInfo(): Record<string, SynologyApiInfoData>;
    protected genRequestOptions(apiName: string, options: {
        method?: "get" | "post";
        params?: Record<string, any>;
        data?: Record<string, any>;
        headers?: Record<string, any>;
    }): Promise<AxiosRequestConfig>;
    protected run(apiName: string, options: {
        method?: "get" | "post";
        params?: Record<string, any>;
        data?: Record<string, any>;
        headers?: Record<string, any>;
    }): Promise<any>;
}
