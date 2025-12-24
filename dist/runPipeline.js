"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.runPipeline = runPipeline;
const promises_1 = require("stream/promises");
const progress_1 = require("./utils/progress");
async function runPipeline(opts) {
    const transforms = [];
    if (opts.transforms) {
        for (const t of opts.transforms) {
            if (isTransformWithOptions(t))
                transforms.push(t.transform);
            else
                transforms.push(t);
        }
    }
    const progress = (0, progress_1.createProgressTracker)({ onProgress: opts.onProgress });
    transforms.unshift(progress.byteCounter);
    const controller = new AbortController();
    if (opts.signal)
        opts.signal.addEventListener('abort', () => controller.abort());
    let timeout;
    if (opts.timeoutMs)
        timeout = setTimeout(() => controller.abort(), opts.timeoutMs);
    try {
        await (0, promises_1.pipeline)(opts.source, ...transforms, opts.destination, { signal: controller.signal });
    }
    finally {
        if (timeout)
            clearTimeout(timeout);
    }
}
function isTransformWithOptions(t) {
    return t && typeof t === 'object' && 'transform' in t;
}
