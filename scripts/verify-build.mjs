import assert from "node:assert/strict";
import { readFile, access, readdir } from "node:fs/promises";
import path from "node:path";

const root = new URL("../dist/", import.meta.url);

async function verifyLocalTargets(html, pageName) {
  for (const [, anchor] of html.matchAll(/href="#([^" ]+)"/g)) {
    assert.ok(
      html.includes(`id="${anchor}"`),
      `Broken local anchor in ${pageName}: ${anchor}`,
    );
  }
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#]*)"/g)) {
    if (url === "/") continue;
    const local = new URL(`.${url}`, root);
    assert.ok(
      local.href.startsWith(root.href),
      `Asset escaped dist in ${pageName}: ${url}`,
    );
    if (url.endsWith("/")) {
      await access(new URL("index.html", local));
    } else {
      await access(local);
    }
  }
}

const html = await readFile(new URL("index.html", root), "utf8");
assert.match(
  html,
  /<link[^>]+rel="canonical"[^>]+href="https:\/\/cerbur\.github\.io\/"/,
);
assert.match(html, /href="https:\/\/cerbur\.github\.io\/blog\/"/);
assert.doesNotMatch(
  html,
  /\/cerbur\.github\.io\/(?:_astro|favicon)|Ryan Fitzgerald|rfitzio|Lorem ipsum|ExtensionKit|aidevroundup|your-email@example|Senior Software Engineer/i,
);
assert.doesNotMatch(
  html,
  /<script\b|mailto:(?:null|undefined)|href="(?:#|undefined|null)"/,
);
for (const section of [
  "hero",
  "about",
  "experience",
  "projects",
  "stack",
  "writing",
  "contact",
]) {
  assert.ok(html.includes(`id="${section}"`), `Missing section: ${section}`);
}
await verifyLocalTargets(html, "index.html");

const shakeframePages = [
  {
    file: "shakeframe/index.html",
    canonical: "https://cerbur.github.io/shakeframe/",
    lang: "en",
    requiredLinks: [
      "/shakeframe/privacy/",
      "/shakeframe/support/",
      "/shakeframe/zh/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
  {
    file: "shakeframe/privacy/index.html",
    canonical: "https://cerbur.github.io/shakeframe/privacy/",
    lang: "en",
    requiredLinks: [
      "/shakeframe/zh/privacy/",
      "/shakeframe/support/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
  {
    file: "shakeframe/support/index.html",
    canonical: "https://cerbur.github.io/shakeframe/support/",
    lang: "en",
    requiredLinks: [
      "/shakeframe/zh/support/",
      "/shakeframe/privacy/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
  {
    file: "shakeframe/zh/index.html",
    canonical: "https://cerbur.github.io/shakeframe/zh/",
    lang: "zh-Hans",
    requiredLinks: [
      "/shakeframe/zh/privacy/",
      "/shakeframe/zh/support/",
      "/shakeframe/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
  {
    file: "shakeframe/zh/privacy/index.html",
    canonical: "https://cerbur.github.io/shakeframe/zh/privacy/",
    lang: "zh-Hans",
    requiredLinks: [
      "/shakeframe/privacy/",
      "/shakeframe/zh/support/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
  {
    file: "shakeframe/zh/support/index.html",
    canonical: "https://cerbur.github.io/shakeframe/zh/support/",
    lang: "zh-Hans",
    requiredLinks: [
      "/shakeframe/support/",
      "/shakeframe/zh/privacy/",
      "mailto:cerbur@foxmail.com",
      "https://www.xiaohongshu.com/user/profile/62d1ac050000000002002354",
      "https://github.com/cerbur",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/",
    ],
  },
];

for (const page of shakeframePages) {
  const pageHtml = await readFile(new URL(page.file, root), "utf8");
  assert.ok(
    pageHtml.includes(`<html lang="${page.lang}">`),
    `Unexpected lang in ${page.file}`,
  );
  assert.ok(
    pageHtml.includes(`<link rel="canonical" href="${page.canonical}">`) ||
      pageHtml.includes(`<link rel="canonical" href="${page.canonical}"/>`) ||
      new RegExp(
        `<link[^>]+rel="canonical"[^>]+href="${page.canonical.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`,
      ).test(pageHtml),
    `Missing or wrong canonical in ${page.file}`,
  );
  assert.doesNotMatch(
    pageHtml,
    /\/cerbur\.github\.io\/(?:_astro|favicon)|<script\b|mailto:(?:null|undefined)|href="(?:#|undefined|null)"/,
    `Disallowed pattern in ${page.file}`,
  );
  for (const requiredLink of page.requiredLinks) {
    assert.ok(
      pageHtml.includes(requiredLink),
      `Missing expected link ${requiredLink} in ${page.file}`,
    );
  }
  await verifyLocalTargets(pageHtml, page.file);
}

async function inspect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = new URL(
      entry.name + (entry.isDirectory() ? "/" : ""),
      directory,
    );
    if (entry.isDirectory()) await inspect(file);
    else if ([".html", ".css", ".js"].includes(path.extname(entry.name))) {
      assert.doesNotMatch(
        await readFile(file, "utf8"),
        /\/(?:Users|private\/tmp|tmp)\//,
        `Local absolute path in ${entry.name}`,
      );
    }
  }
}
await inspect(root);
console.log(
  "Production output verified: root & ShakeFrame canonicals, assets, links, section anchors, blog navigation, no template content or client JavaScript.",
);
