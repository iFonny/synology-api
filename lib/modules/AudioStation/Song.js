import { AudioStationApi } from "../../types/index.js";
export async function getSongList(params) {
    const { additional = ["song_tag", "song_audio", "song_rating"], library = "all", limit = 1000, offset = 0, sort_by = "title", sort_direction = "DESC", ...extraParams } = params;
    const res = await this.run(AudioStationApi.Song, {
        params: {
            method: "list",
            limit: limit,
            offset: offset,
            library: library,
            sort_by: sort_by,
            sort_direction: sort_direction,
            additional: additional.join(","),
            ...extraParams,
        },
    });
    return res;
}
export async function setSongRating(params) {
    const res = await this.run(AudioStationApi.Song, {
        params: {
            method: "setrating",
            id: params.id,
            rating: params.rating,
        },
    });
    return res;
}
