import { SynologyApiResponse } from "../../types/index.js";
export type StartDirSizeCalcParams = {
    path: string;
};
export type StartDirSizeCalcResponse = SynologyApiResponse<{
    taskid: string;
}>;
export declare function startDirSizeCalc(params: StartDirSizeCalcParams): Promise<StartDirSizeCalcResponse>;
export declare function stopDirSizeCalc(params: {
    taskid: string;
}): Promise<SynologyApiResponse<any>>;
export type DirSizeCalcStatusResponse = SynologyApiResponse<{
    finished: boolean;
    num_dir: number;
    num_file: number;
    total_size: number;
}>;
export declare function getDirSizeCalcStatus(params: {
    taskid: string;
}): Promise<DirSizeCalcStatusResponse>;
