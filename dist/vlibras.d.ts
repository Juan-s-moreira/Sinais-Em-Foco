export type VLibrasOpenResult = 'already-open' | 'opened' | 'needs-manual-open' | 'unavailable';
interface VLibrasWidgetApi {
    readonly url?: string;
}
interface VLibrasNamespace {
    readonly Widget: new (appUrl: string) => VLibrasWidgetApi;
}
declare global {
    interface Window {
        VLibras?: VLibrasNamespace;
        vlibras?: VLibrasWidgetApi;
    }
}
export declare function isVLibrasOpen(): boolean;
export declare function openVLibrasIfClosed(onResult: (result: VLibrasOpenResult) => void): void;
export {};
//# sourceMappingURL=vlibras.d.ts.map