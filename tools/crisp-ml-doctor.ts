// Read-only doctor check for the crisp-ml plugin. Prints the plugin doctor JSON contract.
import { existsSync } from "node:fs";
import { join } from "node:path";
const projectDir = process.env.AIDLC_PROJECT_DIR ?? process.cwd();
const harnessDir = process.env.AIDLC_HARNESS_DIR ?? ".claude";
const harnessRoot = join(projectDir, harnessDir);
const entry = harnessDir === ".codex" ? "$aidlc" : "/aidlc";
const fix = `Run \`${entry} plugin sync\` (or re-run the plugin's \`hooks/compose.ts\`).`;
type Severity = "error" | "advisory";
const installed = (relativePath: string, severity: Severity) => ({
  pass: existsSync(join(harnessRoot, relativePath)),
  label: `${relativePath} installed`,
  fix,
  severity,
});
const checks = [
  installed("scopes/crisp-ml-pipeline.md", "error"),
  installed("agents/crisp-ml-data-scientist-agent.md", "error"),
  installed("agents/crisp-ml-mlops-agent.md", "error"),
  installed("knowledge/crisp-ml-data-scientist-agent/methodology.md", "advisory"),
  installed("knowledge/crisp-ml-mlops-agent/methodology.md", "advisory"),
];
process.stdout.write(`${JSON.stringify({ checks })}\n`);
