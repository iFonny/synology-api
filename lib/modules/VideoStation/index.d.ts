import { getInfo } from "./Info.js";
import { getAcrossLibrary, getLibrary } from "./Library.js";
import { getStreamUrl, getStreamId } from "./Streaming.js";
import { getMoiveInfo } from "./Movie.js";
export declare const METHODS: {
    getInfo: typeof getInfo;
    getAcrossLibrary: typeof getAcrossLibrary;
    getLibrary: typeof getLibrary;
    getStreamUrl: typeof getStreamUrl;
    getMoiveInfo: typeof getMoiveInfo;
    getStreamId: typeof getStreamId;
};
export declare const KEY = "VideoStation";
export declare const ALIAS_KEY = "vs";
export type TMethods = typeof METHODS;
