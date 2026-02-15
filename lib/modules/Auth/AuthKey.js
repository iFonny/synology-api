import { SynoApi } from "../../types/index.js";
export async function getAuthKeyGrant(params) {
    const { allow_methods, allow_api } = params;
    const result = await this.run(SynoApi.AuthKey, {
        params: {
            method: "grant",
            allow_api: allow_api,
            allow_methods: JSON.stringify(allow_methods),
        },
    });
    return result;
}
