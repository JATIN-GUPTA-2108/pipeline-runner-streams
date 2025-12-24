import { Transform } from 'stream';

export function parallelTransform(fn: (chunk: any) => Promise<any>, { concurrency = 1 } = {}) {
  let running = 0;
  const queue: any[] = [];

  const t = new Transform({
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
