import { FileStationApi } from "../../types/index.js";
export async function createFolder(params) {
    const { additional = [] } = params;
    const res = await this.run(FileStationApi.CreateFolder, {
        params: {
            method: "create",
            ...params,
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
