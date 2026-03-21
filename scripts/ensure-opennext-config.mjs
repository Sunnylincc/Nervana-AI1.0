import { existsSync, writeFileSync } from "node:fs";

const path = "open-next.config.ts";
if (!existsSync(path)) {
  writeFileSync(
    path,
    "// Auto-generated in CI when missing.\nconst config = {};\n\nexport default config;\n",
    "utf8"
  );
  console.log("Created missing open-next.config.ts for CI build.");
}
