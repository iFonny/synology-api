import { FileStationApi } from "../../types/index.js";
import { isUndfined } from "../../utils/index.js";
export async function getFileList(params = {}) {
    const { additional = ["real_path", "size", "owner", "time"], filetype = "all" } = params;
    if (isUndfined(params.folder_path)) {
        throw new Error("folder_path is required");
    }
    const res = await this.run(FileStationApi.List, {
        params: {
            method: "list",
            ...params,
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
export async function getShareFileList(params = {}) {
    const { additional = ["real_path", "size", "owner", "time"], onlywritable = false } = params;
    const res = await this.run(FileStationApi.List, {
        params: {
            method: "list_share",
            ...params,
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
export async function getVirtualFolderList(params = {}) {
    const { additional = [] } = params;
    const res = await this.run(FileStationApi.VirtualFolder, {
        params: {
            method: "list",
            ...params,
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
