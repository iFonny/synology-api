/**
 * reference :https://global.download.synology.com/download/Document/Software/DeveloperGuide/Package/FileStation/All/enu/Synology_File_Station_API_Guide.pdf
 */
import { getInfo } from "./Info.js";
import { getFileList, getShareFileList, getVirtualFolderList } from "./List.js";
import { addFavorite, deleteFavorite, getFavoriteList, clearBrokenFavorite, editFavorite, } from "./Favorite.js";
import { startSearch, stopSearch, getSearchList, cleanSearch } from "./Search.js";
import { createFolder } from "./CreateFolder.js";
import { getDownloadFile } from "./Download.js";
import { stopDeleteFile, startDeleteFile, getDeleteFileStatus } from "./Delete.js";
import { getThumbUrl } from "./Thumb.js";
import { startDirSizeCalc, stopDirSizeCalc, getDirSizeCalcStatus } from "./DirSize.js";
import { startMD5Calc, stopMD5Calc, getMD5CalcStatus } from "./MD5.js";
import { checkPermission } from "./CheckPermission.js";
import { rename } from "./Rename.js";
import { startCopyMove, getCopyMoveStatus, stopCopyMove } from "./CopyMove.js";
import { getSharingInfo, getSharingList, createSharingLink, deleteSharingLink, editSharingLink, clearInvalidSharingLink, } from "./Sharing.js";
import { getBackgroundTaskList, clearFinishedBackgroundTasks } from "./BackgroundTask.js";
// methods
export const METHODS = {
    getInfo,
    getFileList,
    getShareFileList,
    getVirtualFolderList,
    getFavoriteList,
    addFavorite,
    deleteFavorite,
    editFavorite,
    clearBrokenFavorite,
    startSearch,
    stopSearch,
    getSearchList,
    cleanSearch,
    createFolder,
    getDownloadFile,
    stopDeleteFile,
    startDeleteFile,
    getDeleteFileStatus,
    getThumbUrl,
    startDirSizeCalc,
    stopDirSizeCalc,
    getDirSizeCalcStatus,
    startMD5Calc,
    getMD5CalcStatus,
    stopMD5Calc,
    checkPermission,
    rename,
    clearFinishedBackgroundTasks,
    getBackgroundTaskList,
    getSharingInfo,
    getSharingList,
    createSharingLink,
    deleteSharingLink,
    editSharingLink,
    clearInvalidSharingLink,
    startCopyMove,
    getCopyMoveStatus,
    stopCopyMove,
};
