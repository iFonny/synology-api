import { SynologyApiResponse } from "../../types/index.js";
/**
 * Check if a logged-in user has write permission to create new files/folders in a given folder.
 */
export declare function checkPermission(params: {
    path: string;
    filename: string;
    overwrite: boolean;
    create_only: boolean;
}): Promise<SynologyApiResponse<any>>;
