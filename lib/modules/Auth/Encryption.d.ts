import { SynologyApiResponse } from "../../types/index.js";
export type EncryptionInfoResponse = SynologyApiResponse<{
    cipherkey: string;
    ciphertoken: string;
    public_key: string;
    server_time: number;
}>;
export declare function getEncryptionInfo(): Promise<EncryptionInfoResponse>;
