import { FileStationApi } from "../../types/index.js";
export async function startDirSizeCalc(params) {
    const res = await this.run(FileStationApi.DirSize, {
        params: {
            method: "start",
            ...params,
        },
    });
    return res;
}
export async function stopDirSizeCalc(params) {
    const res = await this.run(FileStationApi.DirSize, {
        params: {
            method: "stop",
            ...params,
        },
    });
    return res;
}
export async function getDirSizeCalcStatus(params) {
    const res = await this.run(FileStationApi.DirSize, {
        params: {
            method: "status",
            ...params,
        },
    });
    return res;
}
