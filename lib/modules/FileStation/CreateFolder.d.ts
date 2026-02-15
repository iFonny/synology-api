import { SynologyApiResponse } from "../../types/index.js";
export type CreateFolderParams = {
    folder_path: string;
    name: string;
    force_parent?: boolean;
    additional: Array<"real_path" | "size" | "owner" | "time" | "perm" | "type">;
};
export type CreateFolderResponse = SynologyApiResponse<{
    folders: Array<{
        isdir: boolean;
        name: string;
        path: string;
    }>;
}>;
export declare function createFolder(params: CreateFolderParams): Promise<CreateFolderResponse>;
