import { CoreApi } from "../../types/index.js";
export async function getSystemStatus() {
    const res = await this.run(CoreApi.SystemStatus, {
        params: {
            method: "get",
        },
    });
    return res;
}
export async function getSystemInfo() {
    const res = await this.run(CoreApi.System, {
        params: {
            method: "info",
        },
    });
    return res;
}
export async function getSystemStorageInfo() {
    const res = await this.run(CoreApi.System, {
        params: {
            method: "info",
            type: "storage",
        },
    });
    return res;
}
export async function getSystemHealth() {
    const res = await this.run(CoreApi.SystemHealth, {
        params: {
            method: "get",
        },
    });
    return res;
}
export async function getSystemUtilization() {
    const res = await this.run(CoreApi.SystemUtilization, {
        params: {
            method: "get",
        },
    });
    return res;
}
