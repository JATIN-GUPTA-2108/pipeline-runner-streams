import { Transform } from 'stream';
export declare function createProgressTracker({ onProgress }: {
    onProgress?: (p: {
        bytes?: number;
        records?: number;
        elapsedMs: number;
    }) => void;
}): {
    byteCounter: Transform;
};
