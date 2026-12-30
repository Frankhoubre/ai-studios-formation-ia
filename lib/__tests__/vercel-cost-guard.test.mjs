import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const ROOT = process.cwd();

function* walkFiles(dir, exts) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walkFiles(full, exts);
    else if (exts.test(entry.name)) yield full;
  }
}

test("next.config.ts disables AVIF and sets minimumCacheTTL", () => {
  const cfg = fs.readFileSync(path.join(ROOT, "next.config.ts"), "utf8");
  assert.ok(!cfg.includes("image/avif"), "Do not enable image/avif in next.config.ts");
  assert.ok(cfg.includes("minimumCacheTTL"), "Keep minimumCacheTTL configured");
});

test("proxy.ts stays scoped to /blog and does not log ai_crawler", () => {
  const proxy = fs.readFileSync(path.join(ROOT, "proxy.ts"), "utf8");
  assert.ok(!proxy.includes("ai_crawler"), "proxy.ts must not log ai_crawler");
  assert.match(proxy, /matcher:\s*\[\s*"\/blog"\s*\]/);
});

test("content routes keep ISR revalidate >= 86400 (news-sitemap >= 3600)", () => {
  const violations = [];
  for (const file of walkFiles(path.join(ROOT, "app"), /\.(ts|tsx)$/)) {
    const rel = path.relative(ROOT, file);
    const src = fs.readFileSync(file, "utf8");
    const match = src.match(/export\s+const\s+revalidate\s*=\s*(\d+)/);
    if (!match) continue;
    const val = Number(match[1]);
    const min = rel === "app/news-sitemap.xml/route.ts" ? 3600 : 86400;
    if (val < min) violations.push(`${rel}: revalidate=${val} (< ${min})`);
  }
  assert.deepEqual(violations, []);
});

test("robots.ts disallows Bytespider/YisouSpider and blocks /api/ for AI_CRAWLERS", () => {
  const robots = fs.readFileSync(path.join(ROOT, "app/robots.ts"), "utf8");
  assert.match(robots, /userAgent:\s*"Bytespider"[\s\S]*?disallow:\s*"\/"/);
  assert.match(robots, /userAgent:\s*"YisouSpider"[\s\S]*?disallow:\s*"\/"/);
  assert.match(robots, /AI_CRAWLERS\.map[\s\S]*?disallow:\s*\["\/api\/",\s*"\/go\/"\]/);
  for (const kept of ["CCBot", "AhrefsBot", "meta-webindexer", "meta-externalagent", "Googlebot", "GPTBot", "ClaudeBot", "PerplexityBot"]) {
    assert.doesNotMatch(robots, new RegExp(`userAgent:\\s*"${kept}"[\\s\\S]{0,80}disallow:\\s*"/"`));
  }
});
