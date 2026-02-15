import { FileStationApi } from "../../types/index.js";
/**
 * Rename a file/folder.
 */
export async function rename(params) {
    const res = await this.run(FileStationApi.Rename, {
        params: {
            method: "rename",
            ...params,
            additional: JSON.stringify(params.additional ?? []),
        },
    });
    return res;
}
