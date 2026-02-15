import { SynologyApiResponse } from "../../types/index.js";
/**
 * fetch song list
 * */
export type AudioStationSongListParams = {
    limit?: number;
    offset?: number;
    library?: "all" | "personal";
    additional?: Array<"song_tag" | "song_audio" | "song_rating">;
    rating_filter?: number;
    album_artist?: string;
    album?: string;
    artist?: string;
    genre?: string;
    sort_by?: "title" | "artist" | "random" | "name";
    sort_direction?: "ASC" | "DESC";
};
export type AudioStationSongListResponse = SynologyApiResponse<{
    offset: number;
    total: number;
    songs: {
        [key: string]: any;
    };
}>;
export declare function getSongList(params: AudioStationSongListParams): Promise<AudioStationSongListResponse>;
/**
 * set song rating
 */
export type AudioStationSetSongRatingParams = {
    id: string;
    rating: number;
};
export declare function setSongRating(params: AudioStationSetSongRatingParams): Promise<SynologyApiResponse<any>>;
