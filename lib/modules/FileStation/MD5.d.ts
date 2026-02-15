import { SynologyApiResponse } from "../../types/index.js";
export declare function startMD5Calc(params: {
    file_path: string;
}): Promise<SynologyApiResponse<{
    taskid: string;
}>>;
export declare function stopMD5Calc(params: {
    taskid: string;
}): Promise<SynologyApiResponse<any>>;
export declare function getMD5CalcStatus(params: {
    taskid: string;
}): Promise<SynologyApiResponse<{
    finished: boolean;
    md5: string;
}>>;
