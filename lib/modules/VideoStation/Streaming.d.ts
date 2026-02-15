import { SynologyApiResponse } from "../../types/index.js";
export declare function getStreamId(id: number): Promise<SynologyApiResponse<{
    format: string;
    stream_id: string;
}>>;
export type VideoStationGetStreamUrlParams = {
    id: number;
};
export type VideoStationGetStreamUrlResponse = SynologyApiResponse<string>;
export declare function getStreamUrl(params: VideoStationGetStreamUrlParams): Promise<VideoStationGetStreamUrlResponse>;
