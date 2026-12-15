// Twin Lanterns — Spot the Difference
// The game itself is static: open game/index.html in a desktop browser (offline).
// This Node 22 entry only verifies the deliverable files are present.
import { existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const game = join(root, "game", "index.html");
if (!existsSync(game)) {
  console.error("Missing game/index.html");
  process.exit(1);
}
console.log(`Twin Lanterns ready: game/index.html (${statSync(game).size} bytes), fully offline.`);
