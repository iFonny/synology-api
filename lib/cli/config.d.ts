export type ConfigEntry = {
    server: string;
    username: string;
    password: string;
};
export type Config = {
    used: string;
    connections: Record<string, ConfigEntry>;
};
export declare const loadConfig: () => Promise<Config>;
export declare const updateConfig: (config: Config) => Promise<void>;
export declare const configCmdRegister: () => void;
