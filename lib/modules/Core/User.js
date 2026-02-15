import { CoreApi } from "../../types/index.js";
export async function getUserList(params) {
    const { additional = ["email", "description", "expired"] } = params || {};
    const res = await this.run(CoreApi.User, {
        params: {
            ...params,
            method: "list",
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
export async function getUserInfo(params) {
    const { additional = [] } = params;
    const res = await this.run(CoreApi.User, {
        params: {
            ...params,
            method: "get",
            type: "local",
            additional: JSON.stringify(additional),
        },
    });
    return res;
}
export async function createUser(params) {
    const res = await this.run(CoreApi.User, {
        params: {
            method: "create",
            ...params,
        },
    });
    return res;
}
