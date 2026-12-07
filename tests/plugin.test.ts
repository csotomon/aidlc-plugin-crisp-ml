// Content checks for the crisp-ml plugin. Self-contained: no AI-DLC checkout needed.
// Composition is checked with `aidlc-plugin-validate.ts`, `aidlc-plugin-build.ts`
// and `aidlc-plugin-test.ts` (see README).
//
// Run: bun test tests/plugin.test.ts
import { describe, expect, test } from "bun:test";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PLUGIN = "crisp-ml";
const read = (...p: string[]) => readFileSync(join(ROOT, ...p), "utf-8");

function frontmatter(text: string): string {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) throw new Error("no frontmatter");
  return m[1];
}
function listField(fm: string, key: string): string[] {
  const m = fm.match(new RegExp(`^${key}:\\n((?:  .*\\n?)*)`, "m"));
  if (!m) return [];
  return [...m[1].matchAll(/^  - (?:artifact: )?(\S+)/gm)].map((x) => x[1]);
}
const stageFiles = ["ideation", "construction", "operation"].flatMap((phase) =>
  readdirSync(join(ROOT, "stages", phase)).map((f) => join("stages", phase, f)),
);

describe("manifest", () => {
  const manifest = JSON.parse(read(".aidlc-plugin", "plugin.json"));
  test("name is the plugin name and not reserved", () => {
    expect(manifest.name).toBe(PLUGIN);
    expect(manifest.name.startsWith("aidlc")).toBe(false);
  });
  test("declares a core range", () => {
    expect(manifest.dependencies).toEqual(["core@>=2.11.5"]);
  });
});

describe("stages", () => {
  test("six stages, one per CRISP-ML(Q) phase", () => {
    expect(stageFiles.length).toBe(6);
  });
  for (const file of stageFiles) {
    const text = read(file);
    const fm = frontmatter(text);
    const slug = fm.match(/^slug: (\S+)/m)![1];
    test(`${slug}: identity, prefix and scope`, () => {
      expect(file.endsWith(`${slug}.md`)).toBe(true);
      expect(fm).toMatch(new RegExp(`^plugin: ${PLUGIN}$`, "m"));
      expect(listField(fm, "scopes")).toEqual(["crisp-ml-pipeline"]);
      for (const a of listField(fm, "produces")) expect(a.startsWith(`${PLUGIN}-`)).toBe(true);
    });
    test(`${slug}: every produced artifact except questions has a template with ## sections`, () => {
      for (const a of listField(fm, "produces")) {
        if (a.endsWith("-questions")) continue;
        const tpl = join("memory", "templates", `${a}.md`);
        expect(existsSync(join(ROOT, tpl)), tpl).toBe(true);
        expect(read(tpl)).toMatch(/^## /m);
      }
    });
    test(`${slug}: ends with the standard sections and reports through the engine`, () => {
      expect(text).toContain("## Steps");
      expect(text).toContain("## Sensors");
      expect(text).toContain("## Learn");
      expect(text).toContain(`engine orchestrate report --stage ${slug}`);
    });
  }
  test("every consumed crisp-ml artifact is produced by an earlier stage", () => {
    const produced = new Set(stageFiles.flatMap((f) => listField(frontmatter(read(f)), "produces")));
    for (const f of stageFiles)
      for (const a of listField(frontmatter(read(f)), "consumes"))
        if (a.startsWith(`${PLUGIN}-`)) expect(produced.has(a), `${f} consumes ${a}`).toBe(true);
  });
});

describe("agents, scope and knowledge", () => {
  for (const f of readdirSync(join(ROOT, "agents"))) {
    test(`${f}: name equals filename stem`, () => {
      const stem = f.replace(/\.md$/, "");
      expect(frontmatter(read("agents", f))).toMatch(new RegExp(`^name: ${stem}$`, "m"));
      expect(existsSync(join(ROOT, "knowledge", stem, "methodology.md"))).toBe(true);
    });
  }
  test("every lead and support agent resolves to a plugin agent or a core persona", () => {
    const own = new Set(readdirSync(join(ROOT, "agents")).map((f) => f.replace(/\.md$/, "")));
    for (const f of stageFiles) {
      const fm = frontmatter(read(f));
      const agents = [fm.match(/^lead_agent: (\S+)/m)![1], ...listField(fm, "support_agents")];
      for (const a of agents) expect(own.has(a) || a.startsWith("aidlc-"), `${f}: ${a}`).toBe(true);
    }
  });
  test("scope name equals filename stem", () => {
    expect(frontmatter(read("scopes", "crisp-ml-pipeline.md"))).toMatch(/^name: crisp-ml-pipeline$/m);
  });
});

describe("contributions", () => {
  test("requirements-analysis fragment lands before the Completion Handoff step", () => {
    const text = read("contributions", "inception", "requirements-analysis.md");
    expect(text).toContain("anchor: after-step:10");
    expect(text).not.toContain("end-of-steps");
  });
});
