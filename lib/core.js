// reference: https://kb.synology.com/zh-tw/DSM/tutorial/What_websites_does_Synology_NAS_connect_to_when_running_services_or_updating_software
import Axios from "axios";
import { isNode } from "./utils/index.js";
import { BaseModuleSynologyApi } from "./modules/index.js";
import { isHttpUrl, getApiKey, isUndfined } from "./utils/index.js";
import { getServerInfo } from "./helpers.js";
import { login, logout, getApiInfo } from "./modules/Api/index.js";
import { resWithErrorCode } from "./errorcodes.js";
import { QuickConnectServerType } from "./types/index.js";
export class SynologyApi extends BaseModuleSynologyApi {
    constructor(options) {
        super();
        this.isConnecting = false;
        this.authInfo = null;
        this.apiInfo = {};
        this.server = options.server;
        this.username = options.username;
        this.password = options.password;
        this.quickConnectServerType = options.quickConnectServerType ?? QuickConnectServerType.proxy;
        this.lanPriority = options.lanPriority ?? false;
        this.baseUrl = `${this.server}/webapi/`;
        this.agent = options.agent ?? undefined;
    }
    async connect() {
        // if quickconnect id
        if (!isHttpUrl(this.server)) {
            this.server = await getServerInfo(this.server, this.quickConnectServerType, this.lanPriority);
            this.baseUrl = `${this.server}/webapi/`;
        }
        try {
            const result = await login(this);
            this.authInfo = result.data;
            this.isConnecting = true;
            await this._getApiInfo();
            return true;
        }
        catch (err) {
            console.error(err);
            return false;
        }
    }
    async disconnect() {
        try {
            await logout(this);
            this.authInfo = null;
            this.apiInfo = {};
            this.isConnecting = false;
            return true;
        }
        catch (err) {
            console.error(err);
            return false;
        }
    }
    async _getApiInfo() {
        try {
            const result = await getApiInfo(this);
            this.apiInfo = result.data;
        }
        catch (err) {
            console.error(err);
        }
    }
    getApiInfoByName(apiName) {
        return this.apiInfo[apiName];
    }
    hasApi(apiName) {
        if (!this.isConnecting) {
            throw new Error("Not connected");
        }
        return Object.prototype.hasOwnProperty.call(this.apiInfo, apiName);
    }
    getApiInfo() {
        if (!this.isConnecting) {
            throw new Error("Not connected");
        }
        return this.apiInfo;
    }
    async genRequestOptions(apiName, options) {
        if (!this.isConnecting) {
            const res = await this.connect();
            if (!res) {
                throw new Error("Not connected");
            }
        }
        if (!this.hasApi(apiName)) {
            throw new Error(`${apiName} not found`);
        }
        const api = this.apiInfo[apiName];
        const url = `${this.baseUrl}${api.path}`;
        // create options
        const requestOptions = {
            url: url,
            method: options.method || "get",
            params: {
                api: apiName,
                version: api.maxVersion || api.minVersion,
                _sid: this.authInfo.sid,
                ...(options.params ?? {}),
            },
            headers: {
                ...(options.headers ?? {}),
                "x-syno-token": this.authInfo.synotoken,
            },
            data: options.data ?? null,
        };
        // https agent for node
        if (isNode) {
            if (this.agent?.https) {
                const { HttpsProxyAgent } = require("https-proxy-agent");
                requestOptions.httpsAgent = new HttpsProxyAgent(`https://${this.agent.https.host}:${this.agent.https.port}`);
            }
            // http agent
            if (this.agent?.http) {
                const { HttpProxyAgent } = require("http-proxy-agent");
                requestOptions.httpAgent = new HttpProxyAgent(`http://${this.agent.http.host}:${this.agent.http.port}`);
            }
        }
        return requestOptions;
    }
    async run(apiName, options) {
        const requestOptions = await this.genRequestOptions(apiName, options);
        const apiKey = getApiKey(apiName);
        try {
            let result = (await Axios(requestOptions)).data;
            if (!isUndfined(apiKey)) {
                result = resWithErrorCode(apiKey, result);
            }
            return result;
        }
        catch (err) {
            return resWithErrorCode(apiKey, { error: err, success: false });
        }
    }
}
