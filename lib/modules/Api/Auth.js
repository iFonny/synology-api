import Axios from "axios";
import { SynoApi } from "../../types/index.js";
export async function login(core) {
    const params = {
        method: "login",
        api: SynoApi.Auth,
        version: 6,
        account: core.username,
        passwd: core.password,
        enable_device_token: "no",
        enable_syno_token: "yes",
        logintype: "local",
        client: "browser",
        session: "webui",
        format: "cookie",
    };
    const url = `${core.baseUrl}entry.cgi`;
    const result = (await Axios.get(url, { params: params })).data;
    if (!result.success) {
        throw new Error(result.error.message);
    }
    return result;
}
export async function logout(core) {
    const params = {
        api: SynoApi.Auth,
        version: 6,
        method: "logout",
    };
    const url = `${core.baseUrl}entry.cgi`;
    const result = (await Axios.get(url, { params: params })).data;
    if (!result.success) {
        throw new Error(result.error.message);
    }
}
