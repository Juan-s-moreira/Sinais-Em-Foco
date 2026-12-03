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
export declare function openVLibrasIfClosed(): 'opened' | 'already-open' | 'unavailable';
export {};
//# sourceMappingURL=vlibras.d.ts.map