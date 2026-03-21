import { existsSync } from "node:fs";
import { spawnSync } from "node:child_process";

const requiredFiles = ["wrangler.jsonc", "next.config.mjs", "open-next.config.ts", "package.json"];
const requiredEnvVars = ["NEXT_PUBLIC_SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_ANON_KEY"];

const missingFiles = requiredFiles.filter((file) => !existsSync(file));
if (missingFiles.length > 0) {
  console.error(`Missing deployment config files: ${missingFiles.join(", ")}`);
  process.exit(1);
}

const missingEnv = requiredEnvVars.filter((key) => !process.env[key]);
if (missingEnv.length > 0) {
  console.error(`Missing environment variables: ${missingEnv.join(", ")}`);
  process.exit(1);
}

const build = spawnSync("npm", ["run", "build"], { stdio: "inherit", shell: true, env: process.env });
if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

const cfBuild = spawnSync("npm", ["run", "cf:build"], { stdio: "inherit", shell: true, env: process.env });
if (cfBuild.status !== 0) {
  process.exit(cfBuild.status ?? 1);
}

console.log("Deployment validation passed.");
