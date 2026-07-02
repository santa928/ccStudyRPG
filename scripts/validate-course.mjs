import { spawnSync } from "node:child_process";

const result = spawnSync("npm", ["run", "test", "--", "src/domain/course/validateCourse.test.ts"], {
  stdio: "inherit",
  shell: process.platform === "win32"
});

process.exit(result.status ?? 1);
