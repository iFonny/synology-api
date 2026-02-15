import { SynologyApiResponse } from "../../types/index.js";
export type VideoStationAcrossLibraryParams = {
    policy?: string;
    limit?: number;
    additional?: string[];
};
interface File {
    audio_bitrate: number;
    audio_codec: string;
    channel: number;
    container_type: string;
    display_x: number;
    display_y: number;
    duration: string;
    ff_video_profile: number;
    filesize: number;
    frame_bitrate: number;
    frame_rate_den: number;
    frame_rate_num: number;
    frequency: number;
    id: number;
    path: string;
    position: number;
    resolutionx: number;
    resolutiony: number;
    rotation: number;
    sharepath: string;
    video_bitrate: number;
    video_codec: string;
    video_level: number;
    video_profile: number;
    watched_ratio: number;
}
export type VideoStationAcrossLibraryResponse = SynologyApiResponse<{
    movie: Array<{
        additional: {
            file: File[];
            watched_ratio: number;
        };
        certificate: string;
        create_time: number;
        id: number;
        last_watched: number;
        library_id: number;
        mapper_id: number;
        original_available: string;
        rating: number;
        sort_title: string;
        tagline: string;
        title: string;
    }>;
}>;
export declare function getAcrossLibrary(params?: VideoStationAcrossLibraryParams): Promise<VideoStationAcrossLibraryResponse>;
export type VideoStationLibraryParams = {
    limit?: number;
};
export type VideoStationLibraryResponse = SynologyApiResponse<{
    offset: number;
    total: number;
    library: Array<{
        id: number;
        is_public: boolean;
        title: string;
        type: string;
        visible: boolean;
    }>;
}>;
export declare function getLibrary(params?: VideoStationLibraryParams): Promise<VideoStationLibraryResponse>;
export {};
