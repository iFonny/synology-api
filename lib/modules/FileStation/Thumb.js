import { FileStationApi } from "../../types/index.js";
import { buildUrlWithQuery } from "../../utils/index.js";
export async function getThumbUrl(params) {
    const { path, size = "small", rotate = 0 } = params;
    const options = await this.genRequestOptions(FileStationApi.Thumb, {
        method: "get",
        params: {
            path,
            size,
            rotate,
        },
    });
    const thumbUrl = buildUrlWithQuery(options.url, options.params);
    return {
        success: true,
        data: thumbUrl,
    };
}
