import { SynologyApiResponse } from "../../types/index.js";
export type SynologyApiGetAuthKeyGrantParams = {
    allow_api: string;
    allow_methods: string[];
};
export declare function getAuthKeyGrant(params: SynologyApiGetAuthKeyGrantParams): Promise<SynologyApiResponse<{
    tid: string;
}>>;
