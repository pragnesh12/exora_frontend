// Runs Next.js. Turbopack has no Android build, so on Termux this switches to
// webpack automatically. Everywhere else it changes nothing.
import { spawn } from "node:child_process";
import { createRequire } from "node:module";

const args = process.argv.slice(2);
if (process.platform === "android" && ["dev", "build"].includes(args[0])) {
  args.push("--webpack");
}

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const child = spawn(process.execPath, [next, ...args], { stdio: "inherit" });

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => child.kill(signal));
}
child.on("exit", (code) => process.exit(code ?? 0));
