import { AudioStationApi } from "../../types/index.js";
export async function createPlaylist(params) {
    const { library = "all", name } = params;
    const res = await this.run(AudioStationApi.Playlist, {
        params: {
            method: "create",
            library,
            name,
        },
    });
    return res;
}
export async function getPlaylist(params) {
    const { library = "all", limit = 1000, offset = 0 } = params;
    const res = await this.run(AudioStationApi.Playlist, {
        params: {
            method: "list",
            limit: limit,
            offset: offset,
            library: library,
        },
    });
    return res;
}
/**
 * deletePlaylist
 * @param id
 * @returns
 */
export async function deletePlaylist(params) {
    const res = await this.run(AudioStationApi.Playlist, {
        params: {
            method: "delete",
            id: params.id,
        },
    });
    return res;
}
