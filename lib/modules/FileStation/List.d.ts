import { SynologyApiResponse } from "../../types/index.js";
/**
 * fetch filestation list
 */
export type FileListRequest = {
    limit?: number;
    offset?: number;
    sort_by?: string;
    sort_direction?: "ASC" | "DESC";
    filetype?: "file" | "dir" | "all";
    folder_path?: string;
    additional?: Array<"real_path" | "size" | "owner" | "time" | "perm" | "type" | "mount_point_type">;
    pattern?: string;
};
export type FileListItem = {
    isdir: boolean;
    name: string;
    path: string;
    additional?: {
        type: string;
        size: number;
        time: {
            atime: number;
            mtime: number;
            ctime: number;
            btime: number;
        };
        real_path: string;
        mount_point_type: string;
        indexed: boolean;
        description: Record<string, any>;
    };
};
export type FileListResponse = SynologyApiResponse<{
    files: FileListItem[];
    offset: number;
    total: number;
}>;
export declare function getFileList(params?: FileListRequest): Promise<FileListResponse>;
/**
 * fetch file share list
 * */
export type FileShareListRequest = {
    limit?: number;
    offset?: number;
    sort_by?: string;
    sort_direction?: "ASC" | "DESC";
    additional?: string[];
    onlywritable?: boolean;
};
export type FileShareListResponse = SynologyApiResponse<{
    shares: FileListItem & {
        hybridshare_cache_status: number;
        hybridshare_pin_status: number;
    }[];
    offset: number;
    total: number;
}>;
export declare function getShareFileList(params?: FileShareListRequest): Promise<FileShareListResponse>;
/**
 * fetch file share list
 * */
export type VirtualFolderListRequest = {
    type?: "Nfs" | "cifs" | "iso";
    limit?: number;
    offset?: number;
    sort_by?: string;
    sort_direction?: "ASC" | "DESC";
    additional?: Array<"real_path" | "owner" | "time" | "perm" | "mount_point_type" | "volume_status">;
};
export type VirtualFolderListResponse = SynologyApiResponse<{
    folders: Array<{
        path: string;
        name: string;
        additional?: {
            real_path?: string;
            owner?: Record<string, any>;
            time?: Record<string, any>;
            perm?: Record<string, any>;
            mount_point_type?: string;
            volume_status?: Record<string, any>;
        };
    }>;
    offset: number;
    total: number;
}>;
export declare function getVirtualFolderList(params?: VirtualFolderListRequest): Promise<VirtualFolderListResponse>;
