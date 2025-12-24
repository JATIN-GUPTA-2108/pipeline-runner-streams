import { Readable, Writable } from "stream";
import { runPipeline } from "./runPipeline";
import { parallelTransform } from "./transforms/parallelTransform";

(async () => {
  const input = Readable.from(["a", "b", "c"], { objectMode: true });
  const out: any[] = [];

  const dest = new Writable({
    objectMode: true,
    write(chunk, _e, cb) {
      out.push(chunk);
      cb();
    },
  });

  await runPipeline({
    source: input,
    transforms: [parallelTransform(async (c) => c.toUpperCase())],
    destination: dest,
  });

  if (out.join("") !== "ABC") {
    throw new Error("Test failed");
  }

  console.log("✅ Test passed");
})();
