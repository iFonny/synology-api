import { SynologyApiResponse } from "../../types/index.js";
export type GetThumbRequest = {
    path: string;
    size?: "small" | "medium" | "large" | "original";
    /**
      Optional. Return rotated
      thumbnail.
      Rotate Options:
      0: Do not rotate.
      1: Rotate 90°.
      2: Rotate 180°.
      3: Rotate 270°.
      4: Rotate 360°.
    */
    rotate?: 0 | 1 | 2 | 3 | 4;
};
export type GetThumbResponse = SynologyApiResponse<{}>;
export declare function getThumbUrl(params: GetThumbRequest): Promise<GetThumbResponse>;
