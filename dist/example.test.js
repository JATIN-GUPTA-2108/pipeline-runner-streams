"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const stream_1 = require("stream");
const runPipeline_1 = require("./runPipeline");
const parallelTransform_1 = require("./transforms/parallelTransform");
(async () => {
    const input = stream_1.Readable.from(["a", "b", "c"], { objectMode: true });
    const out = [];
    const dest = new stream_1.Writable({
        objectMode: true,
        write(chunk, _e, cb) {
            out.push(chunk);
            cb();
        },
    });
    await (0, runPipeline_1.runPipeline)({
        source: input,
        transforms: [(0, parallelTransform_1.parallelTransform)(async (c) => c.toUpperCase())],
        destination: dest,
    });
    if (out.join("") !== "ABC") {
        throw new Error("Test failed");
    }
    console.log("✅ Test passed");
})();
