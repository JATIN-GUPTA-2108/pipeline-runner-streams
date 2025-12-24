"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parallelTransform = parallelTransform;
const stream_1 = require("stream");
function parallelTransform(fn, { concurrency = 1 } = {}) {
    let running = 0;
    const queue = [];
    const t = new stream_1.Transform({
        objectMode: true,
        transform(chunk, _e, cb) {
            queue.push({ chunk, cb });
            next();
        }
    });
    function next() {
        while (running < concurrency && queue.length) {
            const { chunk, cb } = queue.shift();
            running++;
            fn(chunk)
                .then(res => t.push(res))
                .then(() => cb())
                .catch(err => cb(err))
                .finally(() => {
                running--;
                next();
            });
        }
    }
    return t;
}
