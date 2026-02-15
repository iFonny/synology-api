import { getSongList, setSongRating } from "./Song.js";
import { getAlbumList } from "./Album.js";
import { getArtistList } from "./Artist.js";
import { getPlaylist, createPlaylist, deletePlaylist } from "./Playlist.js";
import { getFolderList } from "./Folder.js";
import { getLyrics, searchLyrics } from "./Lyrics.js";
import { getInfo } from "./Info.js";
// methods
export const METHODS = {
    getSongList,
    setSongRating,
    getAlbumList,
    getArtistList,
    getPlaylist,
    createPlaylist,
    deletePlaylist,
    getFolderList,
    getLyrics,
    searchLyrics,
    getInfo,
};
// name space
export const KEY = "AudioStation";
export const ALIAS_KEY = "as";
export var EnumKeys;
(function (EnumKeys) {
    EnumKeys["AudioStation"] = "AudioStation";
    EnumKeys["as"] = "as";
})(EnumKeys || (EnumKeys = {}));
