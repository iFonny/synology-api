import { FileStationApi } from "../../types/index.js";
import { buildUrlWithQuery } from "../../utils/index.js";
export async function getDownloadFile(params) {
    const { path, mode = "download" } = params;
    const api = this.getApiInfoByName(FileStationApi.Download);
    const query = {
        method: "download",
        path,
        mode,
        version: api.maxVersion,
        api: FileStationApi.Download,
        _sid: this.authInfo.sid,
    };
    const url = buildUrlWithQuery(`${this.baseUrl}${api.path}`, query);
    return {
        data: url,
        success: true,
    };
}
