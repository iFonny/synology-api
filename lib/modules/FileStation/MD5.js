import { FileStationApi } from "../../types/index.js";
export async function startMD5Calc(params) {
    const res = await this.run(FileStationApi.MD5, {
        params: {
            method: "start",
            file_path: params.file_path,
        },
    });
    return res;
}
export async function stopMD5Calc(params) {
    const { taskid } = params;
    const res = await this.run(FileStationApi.MD5, {
        params: {
            method: "stop",
            taskid,
        },
    });
    return res;
}
export async function getMD5CalcStatus(params) {
    const res = await this.run(FileStationApi.MD5, {
        params: {
            method: "status",
            taskid: params.taskid,
        },
    });
    return res;
}
