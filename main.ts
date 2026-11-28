// Hand-in program for the Black Friday deal finder (Node 22, standard
// library only). It takes the static site in app/ and the screenshots in
// screenshots/ from this repository and lays them out in the output
// directory, then writes dossier.json there with the vendored make.fun
// library (vendor/makefun-frontend.ts, unchanged from the kit): the dossier
// is the summary the judge reads -- the screenshots, the first load's files
// and bytes, and the site's own source.
//
// The run is deterministic on purpose: it copies files as they are and the
// dossier builder writes no timestamps or random values, so running this
// twice produces byte-identical output. Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader MAKEFUN_OUTPUT_DIR is unset and /output is used instead.
// Serve the site while developing with `node serve.ts` (http://localhost:8080).

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'app'), join(outputDir, 'app'), { recursive: true });

const shotsDir = join(outputDir, 'screenshots');
mkdirSync(shotsDir, { recursive: true });
if (existsSync(join(repoRoot, 'screenshots'))) {
  cpSync(join(repoRoot, 'screenshots'), shotsDir, { recursive: true });
}

// The caps match the gate: at most 4 screenshots of 256 KiB each, at most
// 993 files and directories totalling 16 MiB in app/, and the dossier text
// capped at 160 KiB. buildDossier refuses an entry past them.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
