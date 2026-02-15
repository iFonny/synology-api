import { SynologyApiResponse } from "../../types/index.js";
export type UserListParams = {
    offset?: number;
    limit?: number;
    sort_by?: string;
    sort_direction?: "ASC" | "DESC";
    additional?: Array<"description" | "email" | "expired" | "cannot_chg_passwd" | "passwd_never_expire" | "password_last_change" | "groups" | "2fa_status">;
};
export type UserListResponse = SynologyApiResponse<{
    offset: number;
    total: number;
    users: Array<{
        description: string;
        email: string;
        expired: string;
        name: string;
        passwd_never_expire: boolean;
    }>;
}>;
export declare function getUserList(params?: UserListParams): Promise<UserListResponse>;
export type UserInfoParams = {
    name: string;
    additional?: Array<"description" | "email" | "expired" | "cannot_chg_passwd" | "passwd_never_expire" | "password_last_change">;
};
export type UserInfoResponse = SynologyApiResponse<{
    offset: number;
    total: number;
    users: Array<{
        description: string;
        email: string;
        expired: string;
        name: string;
        passwd_never_expire: boolean;
    }>;
}>;
export declare function getUserInfo(params: UserInfoParams): Promise<UserInfoResponse>;
export type CreateUserParams = {
    name: string;
    description: string;
    email: string;
    expired?: string;
    cannot_chg_passwd?: boolean;
    passwd_never_expire?: boolean;
    notify_by_email?: boolean;
    send_password?: boolean;
};
export type CreateUserResponse = SynologyApiResponse<{
    uid: number;
    name: string;
}>;
export declare function createUser(params: CreateUserParams): Promise<CreateUserResponse>;
