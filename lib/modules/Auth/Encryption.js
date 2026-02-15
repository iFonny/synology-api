import { SynoApi } from "../../types/index.js";
export async function getEncryptionInfo() {
    const res = await this.run(SynoApi.Encryption, {
        params: {
            method: "getinfo",
            format: "module",
        },
    });
    return res;
}
