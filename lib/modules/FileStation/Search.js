import { FileStationApi } from "../../types/index.js";
export async function startSearch(params) {
    const { recursive = true } = params;
    return await this.run(FileStationApi.Search, {
        params: {
            method: "start",
            recursive: recursive,
            ...params,
        },
    });
}
export async function stopSearch(params) {
    return await this.run(FileStationApi.Search, {
        params: {
            method: "stop",
            ...params,
        },
    });
}
export async function getSearchList(params) {
    const { taskid, filetype, limit = 1000, offset = 0, sort_by = "name", additional = ["real_path", "size", "owner", "time", "perm", "type"], sort_direction = "ASC", ...resetParams } = params;
    const res = await this.run(FileStationApi.Search, {
        params: {
            method: "list",
            taskid,
            filetype,
            limit,
            offset,
            sort_by,
            sort_direction,
            additional: JSON.stringify(additional),
            ...resetParams,
        },
    });
    return res;
}
/**
 * Delete search temporary database(s).
 * @param taskid - Unique ID(s) for the search task which are
obtained from start method.
*/
export async function cleanSearch(params) {
    return await this.run(FileStationApi.Search, {
        params: {
            method: "clean",
            ...params,
        },
    });
}
