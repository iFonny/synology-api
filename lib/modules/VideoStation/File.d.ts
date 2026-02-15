import { SynologyApiResponse } from "../../types/index.js";
export type VideoStationFileSetWatchStatusParams = {
    id: number;
    position: number;
};
export declare function setWatchStatus(params: VideoStationFileSetWatchStatusParams): Promise<SynologyApiResponse<any>>;
export type VideoStationGetTrackInfoResponse = SynologyApiResponse<{
    audio: Array<{
        bitrate: number;
        channel: number;
        channel_layout: string;
        codec: string;
        codec_raw: string;
        frequency: number;
        id: string;
        is_default: boolean;
        language: string;
        profile: string;
        sample_rate: number;
        streamid: number;
        track: string;
    }>;
    video: Array<{
        bitrate: number;
        codec: string;
        codec_raw: string;
        codec_tag: string;
        display_x: number;
        display_y: number;
        framerate: number;
        framerate_den: number;
        framerate_num: number;
        id: string;
        language: string;
        level: number;
        pix_fmt: string;
        profile: string;
        resolutionx: number;
        resolutiony: number;
        rotate: number;
        sample_aspect_ratio_den: number;
        sample_aspect_ratio_num: number;
        track: string;
    }>;
}>;
export declare function getTrackInfo(params: {
    id: number;
}): Promise<VideoStationGetTrackInfoResponse>;
