import { FileStationApi } from "../../types/index.js";
/**
 *  Get information of a sharing link by the sharing link ID.
 */
export async function getSharingInfo(params) {
    return await this.run(FileStationApi.Sharing, {
        params: {
            method: "getinfo",
            ...params,
        },
    });
}
export async function getSharingList(params = {}) {
    const res = await this.run(FileStationApi.Sharing, {
        params: {
            method: "list",
            ...params,
        },
    });
    return res;
}
export async function createSharingLink(params) {
    const { path, ...resetParams } = params;
    const res = await this.run(FileStationApi.Sharing, {
        params: {
            method: "create",
            path: Array.isArray(path) ? path.join(",") : path,
            ...resetParams,
        },
    });
    return res;
}
export async function deleteSharingLink(params) {
    const { id } = params;
    const res = await this.run(FileStationApi.Sharing, {
        params: {
            method: "delete",
            id: Array.isArray(id) ? id.join(",") : id,
        },
    });
    return res;
}
/**
 * Remove all expired and broken sharing links.
 */
export async function clearInvalidSharingLink() {
    const res = await this.run(FileStationApi.Sharing, {
        params: {
            method: "clear_invalid",
        },
    });
    return res;
}
export async function editSharingLink(params) {
    const { id, ...resetParams } = params;
    const res = await this.run(FileStationApi.Sharing, {
        params: {
            method: "edit",
            id: Array.isArray(id) ? id.join(",") : id,
            ...resetParams,
        },
    });
    return res;
}
