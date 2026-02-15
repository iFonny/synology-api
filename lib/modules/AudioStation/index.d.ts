import { getSongList, setSongRating } from "./Song.js";
import { getAlbumList } from "./Album.js";
import { getArtistList } from "./Artist.js";
import { getPlaylist, createPlaylist, deletePlaylist } from "./Playlist.js";
import { getFolderList } from "./Folder.js";
import { getLyrics, searchLyrics } from "./Lyrics.js";
import { getInfo } from "./Info.js";
export declare const METHODS: {
    getSongList: typeof getSongList;
    setSongRating: typeof setSongRating;
    getAlbumList: typeof getAlbumList;
    getArtistList: typeof getArtistList;
    getPlaylist: typeof getPlaylist;
    createPlaylist: typeof createPlaylist;
    deletePlaylist: typeof deletePlaylist;
    getFolderList: typeof getFolderList;
    getLyrics: typeof getLyrics;
    searchLyrics: typeof searchLyrics;
    getInfo: typeof getInfo;
};
export declare const KEY = "AudioStation";
export declare const ALIAS_KEY = "as";
export declare enum EnumKeys {
    AudioStation = "AudioStation",
    as = "as"
}
export type TMethods = typeof METHODS;
