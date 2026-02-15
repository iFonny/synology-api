import { DockerApi } from "../../types/index.js";
export async function getContainerList(params) {
    const { type = "all", limit = -1, offset = 0 } = params || {};
    const res = await this.run(DockerApi.Container, {
        params: {
            method: "list",
            type,
            limit,
            offset,
        },
    });
    return res;
}
