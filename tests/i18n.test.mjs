import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const ptRaw = fs.readFileSync(path.join(root, "messages/pt-BR.json"), "utf8");
const enRaw = fs.readFileSync(path.join(root, "messages/en.json"), "utf8");
const configRaw = fs.readFileSync(path.join(root, "lib/config.ts"), "utf8");

const pt = JSON.parse(ptRaw);
const en = JSON.parse(enRaw);

function collectKeyPaths(obj, prefix = "") {
  if (Array.isArray(obj) || obj === null || typeof obj !== "object") {
    return [prefix];
  }
  return Object.keys(obj)
    .sort()
    .flatMap((key) =>
      collectKeyPaths(obj[key], prefix ? `${prefix}.${key}` : key)
    );
}

test("pt-BR and en translation files have identical key structure", () => {
  assert.deepEqual(collectKeyPaths(pt), collectKeyPaths(en));
});

test("projects arrays match in length and order across locales", () => {
  assert.equal(
    pt.portfolio.projects.items.length,
    en.portfolio.projects.items.length
  );
  assert.equal(pt.portfolio.projects.items.length, 5);
  assert.deepEqual(
    pt.portfolio.projects.items.map((item) => item.title),
    en.portfolio.projects.items.map((item) => item.title)
  );
});

test("all referenced project images and OG images exist in public/", () => {
  const publicDir = path.join(root, "public");
  assert.ok(fs.existsSync(path.join(publicDir, "og-image.png")));
  assert.ok(fs.existsSync(path.join(publicDir, "og-image-en.png")));
  assert.equal(fs.existsSync(path.join(publicDir, "pedro-novais-cv.pdf")), false);
  assert.equal(
    fs.existsSync(path.join(publicDir, "pedro-novais-cv-en.pdf")),
    false
  );

  for (const item of pt.portfolio.projects.items) {
    if (item.image) {
      const assetPath = path.join(publicDir, item.image.replace(/^\//, ""));
      assert.ok(fs.existsSync(assetPath), `Missing image: ${item.image}`);
    }
  }
});

test("portfolio content contains no forbidden or outdated claims", () => {
  const forbidden = [
    /\bMLP\b/i,
    /\bABEPE\b/i,
    /Tech Lead/i,
    /\bRails\b/i,
    /\bRuby\b/i,
    /PostgreSQL/i,
    /\bClaude\b/i,
    /\bOpenAI\b/i,
    /LLM Orchestration/i,
    /\b434\b/,
    /40%/,
    /95%/,
    /Dezembro\s+(?:de\s+)?2026/i,
    /December\s+2026/i,
    /usuários reais/i,
    /real users/i,
    /\bPandas\b/i,
    /\bopenpyxl\b/i,
    /\bSelenium\b/i,
    /Seguros Fleet/i,
    /Insurance Workflow/i,
    /demonstração interativa/i,
    /interactive demo/i,
    /—/,
  ];

  const targets = [
    ["messages/pt-BR.json", ptRaw],
    ["messages/en.json", enRaw],
    ["lib/config.ts", configRaw],
  ];

  for (const [file, content] of targets) {
    for (const pattern of forbidden) {
      assert.doesNotMatch(
        content,
        pattern,
        `Forbidden pattern ${pattern} found in ${file}`
      );
    }
  }
});
