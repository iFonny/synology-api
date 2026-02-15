import { FileStationApi } from "../../types/index.js";
export async function startDeleteFile(params) {
    const { accurate_progress = true, recursive = true, path } = params;
    const paths = Array.isArray(path) ? path : [path];
    const res = await this.run(FileStationApi.Delete, {
        params: {
            method: "start",
            path: JSON.stringify(paths),
            accurate_progress,
            recursive,
            search_taskid: params?.search_taskid,
        },
    });
    return res;
}
export async function stopDeleteFile(params) {
    const { taskid } = params;
    const res = await this.run(FileStationApi.Delete, {
        params: {
            method: "stop",
            taskid,
        },
    });
    return res;
}
export async function getDeleteFileStatus(params) {
    const { taskid } = params;
    const res = await this.run(FileStationApi.Delete, {
        params: {
            method: "status",
            taskid,
        },
    });
    return res;
}
