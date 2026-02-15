import { VideoStationApi } from "../../types/index.js";
export async function getMoiveInfo(params) {
    const { additional = ["file"], id } = params;
    const res = await this.run(VideoStationApi.Movie, {
        params: {
            ...params,
            method: "getinfo",
            id: JSON.stringify(id),
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
