import { VideoStationApi } from "../../types/index.js";
export async function getInfo() {
    const res = await this.run(VideoStationApi.Info, {
        params: {
            method: "get",
        },
    });
    return res;
}
