import { FileStationApi } from "../../types/index.js";
export async function getInfo() {
    const res = await this.run(FileStationApi.Info, {
        params: {
            method: "get",
        },
    });
    return res;
}
