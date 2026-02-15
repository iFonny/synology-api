import { FileStationApi } from "../../types/index.js";
/**
 * Check if a logged-in user has write permission to create new files/folders in a given folder.
 */
export async function checkPermission(params) {
    const res = await this.run(FileStationApi.CheckPermission, {
        params: {
            method: "write",
            ...params,
        },
    });
    return res;
}
