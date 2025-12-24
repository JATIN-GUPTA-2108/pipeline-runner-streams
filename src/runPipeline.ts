import { pipeline } from 'stream/promises';
import { Transform } from 'stream';
import type { RunPipelineOptions, TransformWithOptions } from './types';
import { createProgressTracker } from './utils/progress';

export async function runPipeline(opts: RunPipelineOptions): Promise<void> {
  const transforms: Transform[] = [];

  if (opts.transforms) {
    for (const t of opts.transforms) {
      if (isTransformWithOptions(t)) transforms.push(t.transform);
      else transforms.push(t);
    }
  }

  const progress = createProgressTracker({ onProgress: opts.onProgress });
  transforms.unshift(progress.byteCounter);

  const controller = new AbortController();
  if (opts.signal) opts.signal.addEventListener('abort', () => controller.abort());

  let timeout: NodeJS.Timeout | undefined;
  if (opts.timeoutMs) timeout = setTimeout(() => controller.abort(), opts.timeoutMs);

  try {
    await pipeline(
      opts.source as any,
      ...(transforms as any[]),
      opts.destination as any,
      { signal: controller.signal as any }
    );

  } finally {
    if (timeout) clearTimeout(timeout);
  }
}

function isTransformWithOptions(t: any): t is TransformWithOptions {
  return t && typeof t === 'object' && 'transform' in t;
}
