import { AudioStationApi } from "../../types/index.js";
export async function getLyrics(params // song id
) {
    const res = await this.run(AudioStationApi.Lyrics, {
        params: {
            method: "getlyrics",
            id: params.id,
        },
    });
    return res;
}
export async function searchLyrics(params) {
    const { additional = ["full_lyrics"], limit = 1, ...extraParams } = params;
    const res = await this.run(AudioStationApi.LyricsSearch, {
        params: {
            method: "searchlyrics",
            limit: limit,
            additional: additional.join(","),
            ...extraParams,
        },
    });
    return res;
}
