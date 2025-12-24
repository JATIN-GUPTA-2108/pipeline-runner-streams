import type { Readable, Writable, Transform } from 'stream';
export type TransformWithOptions = {
    transform: Transform;
    retry?: number;
};
export type RunPipelineOptions = {
    source: Readable;
    transforms?: Array<Transform | TransformWithOptions>;
    destination: Writable;
    timeoutMs?: number;
    retries?: number;
    signal?: AbortSignal;
    onProgress?: (p: {
        bytes?: number;
        records?: number;
        elapsedMs: number;
    }) => void;
};
