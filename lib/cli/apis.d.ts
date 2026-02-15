export type MethodOptions = {
    params?: string;
    beautify?: boolean;
    list?: boolean;
    output?: string;
};
export declare const onMethodCall: (module: string) => (method: string, options: MethodOptions) => Promise<void>;
export declare const apiCmdRegister: () => void;
