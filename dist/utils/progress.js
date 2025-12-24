"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createProgressTracker = createProgressTracker;
const stream_1 = require("stream");
function createProgressTracker({ onProgress }) {
    let bytes = 0;
    let records = 0;
    const start = Date.now();
    const byteCounter = new stream_1.Transform({
        objectMode: true,
        transform(chunk, enc, cb) {
            if (Buffer.isBuffer(chunk))
                bytes += chunk.length;
            else if (typeof chunk === 'string')
                bytes += Buffer.byteLength(chunk, enc);
            else
                records += 1;
            onProgress?.({ bytes, records, elapsedMs: Date.now() - start });
            this.push(chunk);
            cb();
        }
    });
    return { byteCounter };
}
