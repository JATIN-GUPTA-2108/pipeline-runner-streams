import { Transform } from 'stream';

export function createProgressTracker({ onProgress }: { onProgress?: (p: { bytes?: number; records?: number; elapsedMs: number }) => void }) {
  let bytes = 0;
  let records = 0;
  const start = Date.now();

  const byteCounter = new Transform({
    objectMode: true,
    transform(chunk, enc, cb) {
      if (Buffer.isBuffer(chunk)) bytes += chunk.length;
      else if (typeof chunk === 'string') bytes += Buffer.byteLength(chunk, enc as BufferEncoding);
      else records += 1;

      onProgress?.({ bytes, records, elapsedMs: Date.now() - start });
      this.push(chunk);
      cb();
    }
  });

  return { byteCounter };
}
