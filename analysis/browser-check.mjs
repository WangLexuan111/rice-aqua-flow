import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";

const edgeCandidates = [
  process.env.EDGE_PATH,
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);
const edgePath = edgeCandidates.find((candidate) => fs.existsSync(candidate));
assert.ok(edgePath, "Microsoft Edge was not found; set EDGE_PATH to run the browser check");

const port = 9347;
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "rice-aqua-browser-"));
const pageUrl = pathToFileURL(path.resolve("site/index.html")).href;
const workDir = path.resolve("work");
fs.mkdirSync(workDir, { recursive: true });

const browser = spawn(edgePath, [
  "--headless",
  "--no-sandbox",
  "--disable-gpu",
  "--disable-software-rasterizer",
  "--disable-background-networking",
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  "--window-size=1440,1000",
  "about:blank",
], { stdio: "ignore" });

const sleep = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

async function getTarget() {
  for (let attempt = 0; attempt < 50; attempt += 1) {
    try {
      const response = await fetch(`http://127.0.0.1:${port}/json/list`);
      const targets = await response.json();
      const page = targets.find((target) => target.type === "page");
      if (page) return page;
    } catch {
      // Browser is still starting.
    }
    await sleep(100);
  }
  throw new Error("Timed out waiting for Edge DevTools target");
}

let socket;
let commandId = 0;
const pending = new Map();
const exceptions = [];

function command(method, params = {}) {
  commandId += 1;
  const id = commandId;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    socket.send(JSON.stringify({ id, method, params }));
  });
}

async function evaluate(expression) {
  const response = await command("Runtime.evaluate", {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  if (response.result.exceptionDetails) {
    throw new Error(response.result.exceptionDetails.text);
  }
  return response.result.result.value;
}

async function screenshot(name) {
  const response = await command("Page.captureScreenshot", {
    format: "png",
    fromSurface: true,
    captureBeyondViewport: false,
  });
  fs.writeFileSync(path.join(workDir, name), Buffer.from(response.result.data, "base64"));
}

async function loadPage(width, height) {
  await command("Emulation.setDeviceMetricsOverride", {
    width,
    height,
    deviceScaleFactor: 1,
    mobile: width < 600,
  });
  await command("Page.navigate", { url: pageUrl });
  await sleep(500);
}

async function scrollTo(selector) {
  await evaluate(`(() => {
    document.documentElement.style.scrollBehavior = "auto";
    document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: "start" });
    window.scrollBy(0, -84);
  })()`);
  await sleep(80);
}

try {
  const target = await getTarget();
  socket = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    socket.addEventListener("open", resolve, { once: true });
    socket.addEventListener("error", reject, { once: true });
  });
  socket.addEventListener("message", (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      const callback = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) callback.reject(new Error(message.error.message));
      else callback.resolve(message);
    }
    if (message.method === "Runtime.exceptionThrown") {
      exceptions.push(message.params.exceptionDetails.text);
    }
  });
  await command("Page.enable");
  await command("Runtime.enable");

  await loadPage(1440, 1000);
  const desktop = await evaluate(`(() => ({
    title: document.title,
    lang: document.documentElement.lang,
    cards: document.querySelectorAll(".metric-card").length,
    scenario: document.querySelector("#sc-eroi").textContent,
    insight: document.querySelector("#overview-insight").textContent,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    bodyText: document.body.innerText.length
  }))()`);
  assert.match(desktop.title, /稻鱼/);
  assert.equal(desktop.lang, "zh-CN");
  assert.equal(desktop.cards, 4);
  assert.match(desktop.scenario, /7\.47/);
  assert.match(desktop.insight, /稻螺模式/);
  assert.ok(desktop.bodyText > 3000);
  assert.equal(desktop.overflow, 0, "Desktop page must not overflow horizontally");
  await screenshot("qa-desktop-hero.png");

  await scrollTo("#overview");
  await screenshot("qa-desktop-overview.png");
  await evaluate(`document.querySelector('[data-mode="rice_snail"]').click()`);
  await sleep(100);
  const switched = await evaluate(`document.querySelector("#sc-eroi").textContent`);
  assert.match(switched, /9\.88/);

  await scrollTo("#scenario");
  await evaluate(`(() => {
    const input = document.querySelector("#range-feed");
    input.value = "20";
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await sleep(100);
  const scenario = await evaluate(`(() => ({
    label: document.querySelector("#out-feed").textContent,
    delta: document.querySelector("#sc-eroi-delta").textContent,
    explanation: document.querySelector("#scenario-explanation").textContent
  }))()`);
  assert.equal(scenario.label, "+20%");
  assert.doesNotMatch(scenario.delta, /0\.00/);
  assert.match(scenario.explanation, /表观氮盈余/);
  await screenshot("qa-desktop-scenario.png");
  await evaluate(`document.querySelector("#scenario-reset").click()`);

  await scrollTo("#energy");
  await screenshot("qa-desktop-energy.png");
  await scrollTo("#materials");
  await screenshot("qa-desktop-materials.png");

  await scrollTo("#explorer");
  await evaluate(`document.querySelector('[data-table="outputs"]').click()`);
  await sleep(80);
  const table = await evaluate(`(() => ({
    rows: document.querySelectorAll("#data-table-body tr").length,
    selected: document.querySelector('[data-table="outputs"]').getAttribute("aria-selected"),
    download: document.querySelector("#download-csv").getAttribute("href")
  }))()`);
  assert.equal(table.rows, 6);
  assert.equal(table.selected, "true");
  assert.equal(table.download, "data/outputs.csv");
  await screenshot("qa-desktop-data.png");

  await loadPage(390, 844);
  const mobile = await evaluate(`(() => ({
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
    h1Width: Math.round(document.querySelector("h1").getBoundingClientRect().width),
    viewport: document.documentElement.clientWidth,
    navScrollable: document.querySelector(".site-header nav").scrollWidth >= document.querySelector(".site-header nav").clientWidth,
    offenders: [...document.querySelectorAll("body *")]
      .map((element) => ({ element, rect: element.getBoundingClientRect() }))
      .filter(({ rect }) => rect.right > document.documentElement.clientWidth + 1 && rect.width > 0)
      .sort((a, b) => b.rect.right - a.rect.right)
      .slice(0, 6)
      .map(({ element, rect }) => ({
        tag: element.tagName,
        id: element.id,
        className: String(element.className).slice(0, 60),
        left: Math.round(rect.left),
        right: Math.round(rect.right),
        width: Math.round(rect.width)
      })),
    leakers: [...document.querySelectorAll("body *")]
      .filter((element) => element.scrollWidth > element.clientWidth + 1 && getComputedStyle(element).overflowX === "visible")
      .map((element) => ({
        tag: element.tagName,
        id: element.id,
        className: String(element.className).slice(0, 60),
        client: element.clientWidth,
        scroll: element.scrollWidth
      }))
      .sort((a, b) => (b.scroll - b.client) - (a.scroll - a.client))
      .slice(0, 8)
  }))()`);
  assert.ok(mobile.overflow <= 1, `390px page overflowed by ${mobile.overflow}px: ${JSON.stringify(mobile.leakers)}`);
  assert.ok(mobile.h1Width <= mobile.viewport);
  assert.equal(mobile.navScrollable, true);
  await screenshot("qa-mobile-hero.png");
  await scrollTo("#overview");
  await screenshot("qa-mobile-overview.png");
  await scrollTo("#scenario");
  await screenshot("qa-mobile-scenario.png");

  await loadPage(320, 760);
  const narrow = await evaluate(`document.documentElement.scrollWidth - document.documentElement.clientWidth`);
  assert.ok(narrow <= 1, `320px page overflowed by ${narrow}px`);

  assert.deepEqual(exceptions, [], `Browser exceptions: ${exceptions.join("; ")}`);
  process.stdout.write("Browser verified at 1440px, 390px, and 320px; mode switch, scenario recompute, reset, and data tabs passed.\n");
} finally {
  try {
    if (socket?.readyState === WebSocket.OPEN) await command("Browser.close");
  } catch {
    // Best-effort browser shutdown.
  }
  socket?.close();
  browser.kill();
  await sleep(100);
  fs.rmSync(profile, { recursive: true, force: true });
}
