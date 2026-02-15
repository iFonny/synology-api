import { SynologyApiResponse } from "../../types/index.js";
export type DownloadFileParams = {
    path: string;
    mode?: "download" | "open";
};
export type DownloadFileResponse = SynologyApiResponse<string>;
export declare function getDownloadFile(params: DownloadFileParams): Promise<DownloadFileResponse>;
