export function isObjEmpty(obj) {
    return obj && typeof obj === "object" && Object.keys(obj).length === 0;
}
export function queryObjToString(params) {
    if (isObjEmpty(params)) {
        return "";
    }
    return Object.keys(params)
        .map((key) => encodeURIComponent(key) + "=" + encodeURIComponent(params[key]))
        .join("&");
}
export function isHttpUrl(url) {
    return /^https?:\/\//.test(url);
}
export function isUndfined(value) {
    return value === undefined;
}
export function getApiKey(apiName) {
    return apiName.split(".")[1];
}
export function buildUrlWithQuery(url, query) {
    return `${url}?${queryObjToString(query)}`;
}
