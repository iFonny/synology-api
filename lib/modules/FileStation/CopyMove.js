import { FileStationApi } from "../../types/index.js";
export async function startCopyMove(params) {
    const res = await this.run(FileStationApi.CopyMove, {
        params: {
            method: "start",
            ...params,
        },
    });
    return res;
}
export async function getCopyMoveStatus(params) {
    const res = await this.run(FileStationApi.CopyMove, {
        params: {
            method: "status",
            taskid: params.taskid,
        }
    });
    return res;
}
export async function stopCopyMove(params) {
    const res = await this.run(FileStationApi.CopyMove, {
        params: {
            method: "stop",
            taskid: params.taskid,
        }
    });
    return res;
}
