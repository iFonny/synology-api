import { FileStationApi } from "../../types/index.js";
/**
 * get background task list
 */
export async function getBackgroundTaskList(params) {
    const res = await this.run(FileStationApi.BackgroundTask, {
        params: {
            method: "list",
            ...(params ?? {}),
        },
    });
    return res;
}
export async function clearFinishedBackgroundTasks(params) {
    const res = await this.run(FileStationApi.BackgroundTask, {
        params: {
            method: "clear_finished",
            ...params,
        },
    });
    return res;
}
