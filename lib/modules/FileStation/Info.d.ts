import { SynologyApiResponse } from "../../types/index.js";
/**
 * get filestation info
 */
export type FileStationInfoResponse = SynologyApiResponse<{
    is_manager: boolean;
    support_virtual_protocol: number;
    support_sharing: boolean;
    hostname: string;
}>;
export declare function getInfo(): Promise<FileStationInfoResponse>;
