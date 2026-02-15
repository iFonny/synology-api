import Axios from "axios";
import { SynoApi } from "../../types/index.js";
export async function getApiInfo(core) {
    const params = {
        api: SynoApi.Info,
        version: 1,
        method: "query",
    };
    const url = `${core.baseUrl}entry.cgi`;
    const result = (await Axios.get(url, { params: params })).data;
    if (!result.success) {
        throw new Error(result.error.message);
    }
    return result;
}
