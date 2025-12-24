import { Transform } from 'stream';
export declare function parallelTransform(fn: (chunk: any) => Promise<any>, { concurrency }?: {
    concurrency?: number | undefined;
}): Transform;
