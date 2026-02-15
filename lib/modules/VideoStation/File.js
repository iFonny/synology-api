import { VideoStationApi } from "../../types/index.js";
// 设置观看进度
export async function setWatchStatus(params) {
    const res = await this.run(VideoStationApi.File, {
        params: {
            method: "set_watchstatus",
            ...params,
        },
    });
    return res;
}
// 获取媒体信息
export async function getTrackInfo(params) {
    return await this.run(VideoStationApi.File, {
        params: {
            method: "get_track_info",
            ...params,
        },
    });
}
