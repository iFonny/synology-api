import { AudioStationApi } from "../../types/index.js";
export async function getArtistList(params) {
    const { additional = ["song_tag", "song_audio", "song_rating"], library = "all", limit = 10, sort_by = "title", sort_direction = "ASC", keyword = "", ...extraParams } = params;
    const res = await this.run(AudioStationApi.Search, {
        params: {
            method: "list",
            limit: limit,
            keyword: keyword,
            library: library,
            sort_by: sort_by,
            sort_direction: sort_direction,
            additional: additional.join(","),
            ...extraParams,
        },
    });
    return res;
}
