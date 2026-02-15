import { SynologyApiResponse } from "../../types/index.js";
export declare function getLyrics(params: {
    id: string;
}): Promise<SynologyApiResponse<{
    lyrics: string;
}>>;
export type AudioStationSearchLyricsParams = {
    title?: string;
    artist?: string;
    limit?: number;
    additional?: Array<"full_lyrics" | string>;
};
export type AudioStationSearchLyricsResponse = SynologyApiResponse<{
    lyrics: Array<{
        additional: {
            full_lyrics: string;
        };
        artist: string;
        id: string;
        partial_lyrics: string;
        plugin: string;
        title: string;
    }>;
}>;
export declare function searchLyrics(params: AudioStationSearchLyricsParams): Promise<AudioStationSearchLyricsResponse>;
