import { existsSync, writeFileSync } from "node:fs";

const path = "open-next.config.ts";
if (!existsSync(path)) {
  writeFileSync(
    path,
    'import { defineCloudflareConfig } from "@opennextjs/cloudflare";\n\nexport default defineCloudflareConfig();\n',
    "utf8"
  );
  console.log("Created missing open-next.config.ts for CI build.");
}
