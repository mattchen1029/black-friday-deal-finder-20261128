// Deal Beacon — the hand-in program for black-friday-deal-finder-01.
//
// Node 22, standard library only. It takes this repository's app/ (the deal
// finder site, plain static files) and screenshots/ (renders of the site),
// copies them into the output directory, and writes dossier.json there with
// buildDossier from the vendored make.fun library. The grader runs this
// program twice and expects the same bytes both times, so there is nothing
// here that depends on the time, the network or the machine.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(here, "app"), join(out, "app"), { recursive: true });
mkdirSync(join(out, "screenshots"), { recursive: true });
if (existsSync(join(here, "screenshots"))) {
  cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });
}

// The caps mirror the gate's: at most 4 screenshots of 256 KiB, app/ at most
// 993 entries and 16 MiB, and the dossier text at most 160 KiB.
writeFileSync(
  join(out, "dossier.json"),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
