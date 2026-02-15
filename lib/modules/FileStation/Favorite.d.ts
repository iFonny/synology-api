import { SynologyApiResponse } from "../../types/index.js";
export type FavoriteListParams = {
    limit?: number;
    offset?: number;
    sort_by?: string;
    sort_direction?: "ASC" | "DESC";
    additional?: string[];
    status_filter: "all" | "valid" | "broken";
};
export type FavoriteListResponse = SynologyApiResponse<{
    is_manager: boolean;
    support_virtual_protocol: number;
    support_sharing: boolean;
    hostname: string;
}>;
export declare function getFavoriteList(params: FavoriteListParams): Promise<FavoriteListResponse>;
export type AddFavoriteParams = {
    path: string;
    name: string;
    index: number;
};
/**
 * add favorite
 */
export declare function addFavorite(params: FavoriteListParams): Promise<SynologyApiResponse<any>>;
export type RemoveFavoriteParams = {
    path: string;
};
/**
 * remove favorite
 */
export declare function deleteFavorite(params: RemoveFavoriteParams): Promise<SynologyApiResponse<any>>;
/**
 * clear_broken
 * Delete all broken statuses of favorites.
 */
export declare function clearBrokenFavorite(): Promise<SynologyApiResponse<any>>;
export type EditFavoriteParams = {
    path: string;
    name: string;
};
/**
 * Edit a favorite name
*/
export declare function editFavorite(params: EditFavoriteParams): Promise<SynologyApiResponse<any>>;
