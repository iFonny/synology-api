import { QuickConnectServerType } from "./types/index.js";
export type ServerInfo = {
    env?: {
        control_host: string;
    };
    server: {
        external: {
            ip: string;
        };
        interface: {
            ip: string;
        }[];
    };
    service: {
        relay_ip: string;
        relay_port: number;
    };
};
export declare const getServerInfo: (quickConnectId: string, quickConnectServerType: QuickConnectServerType, lanPriority?: boolean) => Promise<any>;
export declare const pingpang: (server: string) => Promise<boolean>;
