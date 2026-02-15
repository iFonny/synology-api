/**
 * api info
 * */
export var SynoApi;
(function (SynoApi) {
    SynoApi["Auth"] = "SYNO.API.Auth";
    SynoApi["Info"] = "SYNO.API.Info";
    SynoApi["OTP"] = "SYNO.API.OTP";
    SynoApi["AuthKey"] = "SYNO.API.Auth.Key";
    SynoApi["Encryption"] = "SYNO.API.Encryption";
})(SynoApi || (SynoApi = {}));
/**
 * AudioStation
 * */
export var AudioStationApi;
(function (AudioStationApi) {
    AudioStationApi["Song"] = "SYNO.AudioStation.Song";
    AudioStationApi["Album"] = "SYNO.AudioStation.Album";
    AudioStationApi["Artist"] = "SYNO.AudioStation.Artist";
    AudioStationApi["Search"] = "SYNO.AudioStation.Search";
    AudioStationApi["Playlist"] = "SYNO.AudioStation.Playlist";
    AudioStationApi["Folder"] = "SYNO.AudioStation.Folder";
    AudioStationApi["Cover"] = "SYNO.AudioStation.Cover";
    AudioStationApi["Download"] = "SYNO.AudioStation.Download";
    AudioStationApi["Info"] = "SYNO.AudioStation.Info";
    AudioStationApi["Lyrics"] = "SYNO.AudioStation.Lyrics";
    AudioStationApi["LyricsSearch"] = "SYNO.AudioStation.LyricsSearch";
    AudioStationApi["Radio"] = "SYNO.AudioStation.Radio";
    AudioStationApi["Stream"] = "SYNO.AudioStation.Stream";
    AudioStationApi["Tag"] = "SYNO.AudioStation.Tag";
})(AudioStationApi || (AudioStationApi = {}));
/**
 * FileStation API
 */
export var FileStationApi;
(function (FileStationApi) {
    FileStationApi["File"] = "SYNO.FileStation.File";
    FileStationApi["Delete"] = "SYNO.FileStation.Delete";
    FileStationApi["Info"] = "SYNO.FileStation.Info";
    FileStationApi["Favorite"] = "SYNO.FileStation.Favorite";
    FileStationApi["Search"] = "SYNO.FileStation.Search";
    FileStationApi["List"] = "SYNO.FileStation.List";
    FileStationApi["Share"] = "SYNO.FileStation.Share";
    FileStationApi["Upload"] = "SYNO.FileStation.Upload";
    FileStationApi["Download"] = "SYNO.FileStation.Download";
    FileStationApi["VirtualFolder"] = "SYNO.FileStation.VirtualFolder";
    FileStationApi["Thumb"] = "SYNO.FileStation.Thumb";
    FileStationApi["DirSize"] = "SYNO.FileStation.DirSize";
    FileStationApi["MD5"] = "SYNO.FileStation.MD5";
    FileStationApi["CheckPermission"] = "SYNO.FileStation.CheckPermission";
    FileStationApi["Sharing"] = "SYNO.FileStation.Sharing";
    FileStationApi["CreateFolder"] = "SYNO.FileStation.CreateFolder";
    FileStationApi["Rename"] = "SYNO.FileStation.Rename";
    FileStationApi["CopyMove"] = "SYNO.FileStation.CopyMove";
    FileStationApi["Extract"] = "SYNO.FileStation.Extract";
    FileStationApi["Compress"] = "SYNO.FileStation.Compress";
    FileStationApi["BackgroundTask"] = "SYNO.FileStation.BackgroundTask";
})(FileStationApi || (FileStationApi = {}));
/**
 * VideoStation API
 */
export var VideoStationApi;
(function (VideoStationApi) {
    VideoStationApi["Info"] = "SYNO.VideoStation2.Info";
    VideoStationApi["Library"] = "SYNO.VideoStation2.Library";
    VideoStationApi["AcrossLibrary"] = "SYNO.VideoStation2.AcrossLibrary";
    VideoStationApi["HomeVideo"] = "SYNO.VideoStation2.HomeVideo";
    VideoStationApi["File"] = "SYNO.VideoStation2.File";
    VideoStationApi["Streaming"] = "SYNO.VideoStation2.Streaming";
    VideoStationApi["Movie"] = "SYNO.VideoStation2.Movie";
})(VideoStationApi || (VideoStationApi = {}));
/**
 * core api
 */
export var CoreApi;
(function (CoreApi) {
    /**
     * package api
     */
    CoreApi["Package"] = "SYNO.Core.Package";
    CoreApi["PackageControl"] = "SYNO.Core.Package.Control";
    /**
     *  System api
     */
    CoreApi["System"] = "SYNO.Core.System";
    CoreApi["SystemProcess"] = "SYNO.Core.System.Process";
    CoreApi["SystemStatus"] = "SYNO.Core.System.Status";
    CoreApi["SystemUtilization"] = "SYNO.Core.System.Utilization";
    CoreApi["SystemHealth"] = "SYNO.Core.System.SystemHealth";
    /**
     * User api
     * */
    CoreApi["User"] = "SYNO.Core.User";
    CoreApi["Group"] = "SYNO.Core.User.Group";
    CoreApi["PasswordPolicy"] = "SYNO.Core.User.PasswordPolicy";
    CoreApi["PasswordExpiry"] = "SYNO.Core.User.PasswordExpiry";
    CoreApi["PasswordConfirm"] = "SYNO.Core.User.PasswordConfirm";
    CoreApi["UsernamePolicy"] = "SYNO.Core.User.UsernamePolicy";
})(CoreApi || (CoreApi = {}));
/**
 * docker api
 */
export var DockerApi;
(function (DockerApi) {
    DockerApi["Container"] = "SYNO.Docker.Container";
    DockerApi["Image"] = "SYNO.Docker.Image";
    DockerApi["Network"] = "SYNO.Docker.Network";
    DockerApi["Migrate"] = "SYNO.Docker.Migrate";
})(DockerApi || (DockerApi = {}));
