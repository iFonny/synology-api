import { FileStationApi } from "../../types/index.js";
export async function getFavoriteList(params) {
    const { additional = ["real_path", "size", "owner", "time"], ...resetParams } = params;
    const res = await this.run(FileStationApi.Favorite, {
        params: {
            method: "list",
            ...resetParams,
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
/**
 * add favorite
 */
export async function addFavorite(params) {
    const res = await this.run(FileStationApi.Favorite, {
        params: {
            method: "add",
            ...params,
        },
    });
    return res;
}
/**
 * remove favorite
 */
export async function deleteFavorite(params) {
    const res = await this.run(FileStationApi.Favorite, {
        params: {
            method: "delete",
            ...params,
        },
    });
    return res;
}
/**
 * clear_broken
 * Delete all broken statuses of favorites.
 */
export async function clearBrokenFavorite() {
    const res = await this.run(FileStationApi.Favorite, {
        params: {
            method: "clear_broken",
        },
    });
    return res;
}
/**
 * Edit a favorite name
*/
export async function editFavorite(params) {
    const res = await this.run(FileStationApi.Favorite, {
        params: {
            method: "edit",
            ...params
        },
    });
    return res;
}
