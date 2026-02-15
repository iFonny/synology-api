import { AudioStationApi } from "../../types/index.js";
export async function getInfo() {
    const res = await this.run(AudioStationApi.Info, {
        params: {
            method: "getinfo",
        },
    });
    return res;
}
