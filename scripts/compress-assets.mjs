import { gzipSync, brotliCompressSync, constants } from 'node:zlib';
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.argv[2] || 'dist';
const compressible = /\.(js|css|html|json|svg|xml|txt|mjs|map)$/i;

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      walk(p);
      continue;
    }
    if (!compressible.test(name) || name.endsWith('.gz') || name.endsWith('.br')) continue;
    const buf = readFileSync(p);
    if (buf.length < 1024 && !name.endsWith('.html')) continue;
    writeFileSync(`${p}.gz`, gzipSync(buf, { level: 9 }));
    writeFileSync(
      `${p}.br`,
      brotliCompressSync(buf, {
        params: { [constants.BROTLI_PARAM_QUALITY]: 11 },
      }),
    );
    console.log(`compressed ${p} (${buf.length} B)`);
  }
}

walk(root);
