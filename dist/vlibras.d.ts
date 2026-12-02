export type VLibrasActionStatus = 'opening' | 'translating' | 'unavailable';
interface VLibrasPlayerApi {
    readonly translate?: (text: string) => void;
    readonly play?: () => void;
}
interface VLibrasPluginApi {
    readonly translate?: (text: string) => void;
    readonly play?: () => void;
    readonly player?: VLibrasPlayerApi;
}
interface VLibrasWidgetApi {
    readonly translate?: (text: string) => void;
    readonly play?: () => void;
    readonly player?: VLibrasPlayerApi;
    readonly plugin?: VLibrasPluginApi;
}
declare global {
    interface Window {
        vlibras?: VLibrasWidgetApi;
    }
}
export declare function isVLibrasOpen(): boolean;
export declare function isVLibrasPlayerReady(): boolean;
export declare function preventVLibrasClickCapture(element: HTMLElement): void;
export declare function translateInVLibras(text: string): void;
export declare function translateIfVLibrasOpen(text: string): boolean;
export declare function cancelPendingVLibrasTranslation(): void;
export declare function openAndTranslateInVLibras(text: string, onStatusChange?: (status: VLibrasActionStatus) => void): void;
export {};
//# sourceMappingURL=vlibras.d.ts.map