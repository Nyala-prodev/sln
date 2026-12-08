import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";

const root = path.resolve(import.meta.dirname, "..");

test("index loads every declared local stylesheet and script", () => {
  const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const resources = [
    ...html.matchAll(/<(?:link|script)\b[^>]*(?:href|src)="([^"]+)"/g),
  ]
    .map((match) => match[1])
    .filter((resource) => !resource.startsWith("http") && resource !== "data:,");

  assert.ok(resources.includes("materials-ui.js"));
  assert.ok(resources.includes("content/sains.js"));
  assert.match(html, /id="fullscreen-toggle"/);
  assert.match(html, /id="fullscreen-message"/);
  assert.match(html, /id="maximize-window"/);
  assert.match(html, /id="materials-root"/);
  resources.forEach((resource) => {
    const filePath = resource.split("?")[0];
    assert.ok(fs.existsSync(path.join(root, filePath)), `Missing local resource: ${filePath}`);
  });
});

test("workspace core accepts the configured password and preserves window transitions", () => {
  const context = vm.createContext({ console });
  context.globalThis = context;
  vm.runInContext(fs.readFileSync(path.join(root, "data.mjs"), "utf8"), context);
  vm.runInContext(fs.readFileSync(path.join(root, "app.mjs"), "utf8"), context);

  assert.equal(context.SLNCore.verifyPassword("SLN2026"), true);
  assert.equal(context.SLNCore.verifyPassword("sln2026"), false);
  assert.equal(context.SLNCore.transitionWindowMode("closed", "open"), "open");
  assert.equal(context.SLNCore.transitionWindowMode("open", "minimize"), "minimized");
  assert.equal(context.SLNCore.transitionWindowMode("minimized", "restore"), "open");
  assert.equal(context.SLNCore.transitionWindowMode("open", "toggleMaximize"), "maximized");
});

test("all 24 standalone games remain present", () => {
  const games = fs.readdirSync(root).filter((name) => /^\d{2}-.+\.html$/.test(name));
  assert.equal(games.length, 24);
  assert.deepEqual(
    games.map((name) => Number(name.slice(0, 2))).sort((a, b) => a - b),
    Array.from({ length: 24 }, (_, index) => index + 1),
  );
});

test("Tebak Kata Baku saves its own record key", () => {
  const html = fs.readFileSync(path.join(root, "04-tebak-kata-baku.html"), "utf8");
  assert.match(html, /let key='nyala-baku-'\+level\+'-'\+mode/);
  assert.doesNotMatch(html, /let key='nyala-sentence-'\+level\+'-'\+mode/);
});

test("browser fullscreen preserves workspace chrome and dock", () => {
  const css = fs.readFileSync(path.join(root, "workspace-polish.css"), "utf8");
  assert.doesNotMatch(css, /:fullscreen[^{}]*\.main-dock[^{}]*\{[^{}]*display\s*:\s*none/);
  assert.match(css, /:fullscreen \.material-window\.is-maximized\{[^}]*bottom:100px/);
  assert.match(css, /:fullscreen \.material-window\.is-maximized\{[^}]*transform:none/);
});
