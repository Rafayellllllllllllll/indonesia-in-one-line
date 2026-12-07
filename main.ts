// Writes one line promoting Indonesia to someone who has never been.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "Come for a banana pancake on a Sanur dawn path; stay because one ordinary Tuesday can hold a volcano over rice terraces, rendang eaten by hand at a Padang table, and a night ferry toward an island you smell before you see it.");
