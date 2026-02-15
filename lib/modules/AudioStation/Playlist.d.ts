import { SynologyApiResponse } from "../../types/index.js";
export type AudioStationCreatePlaylistParams = {
    library?: "all" | "personal";
    name: string;
};
export type AudioStationCreatePlaylistResponse = SynologyApiResponse<{
    id: string;
}>;
export declare function createPlaylist(params: AudioStationCreatePlaylistParams): Promise<AudioStationCreatePlaylistResponse>;
export type AudioStationPlaylistParams = {
    limit?: number;
    offset?: number;
    library?: "all" | "personal";
};
export type AudioStationPlaylistResponse = SynologyApiResponse<{
    offset: number;
    total: number;
    playlists: Array<{
        id: string;
        library: string;
        name: string;
        sharing_status: string;
        type: string;
    }>;
}>;
export declare function getPlaylist(params: AudioStationPlaylistParams): Promise<AudioStationPlaylistResponse>;
/**
 * deletePlaylist
 * @param id
 * @returns
 */
export declare function deletePlaylist(params: {
    id: string;
}): Promise<SynologyApiResponse<any>>;
