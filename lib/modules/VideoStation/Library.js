import { VideoStationApi } from "../../types/index.js";
export async function getAcrossLibrary(params = {}) {
    const { additional = ["summary", "poster_mtime", "backdrop_mtime", "file"], policy = "top_rating", limit = 20, } = params;
    const res = await this.run(VideoStationApi.AcrossLibrary, {
        params: {
            method: "list_movie",
            additional: JSON.stringify(additional),
            policy,
            limit,
            ...params,
        },
    });
    return res;
}
export async function getLibrary(params = {}) {
    const res = await this.run(VideoStationApi.Library, {
        params: {
            method: "list",
            ...params,
        },
    });
    return res;
}
