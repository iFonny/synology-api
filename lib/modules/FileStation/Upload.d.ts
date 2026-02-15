import { AxiosProgressEvent } from "axios";
import { SynologyApiResponse } from "../../types/index.js";
declare enum OverwriteEnum {
    OVERWRITE = "overwrite",
    SKIP = "skip"
}
export type UploadFileParams = {
    path: string;
    file: File | Blob | string | any;
    overwrite?: OverwriteEnum;
    create_parents?: boolean;
    onUploadProgress?: (progress: AxiosProgressEvent) => void;
};
export type UploadFileResponse = SynologyApiResponse<{
    blSkip: boolean;
    file: string;
    pid: number;
    progress: number;
}>;
export declare function uploadFile(params: UploadFileParams): Promise<any>;
export {};
