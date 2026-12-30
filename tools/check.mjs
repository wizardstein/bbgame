// After `npm run build`: does the page hold together? Links and files, the same
// sections in both languages, and a privacy page that names whoever the code talks to.
import { existsSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { PATHS, STORES } from "../page/site.js";
import { WORDS } from "../page/words.js";

const root = join(import.meta.dirname, "..");
const read = (file) => readFileSync(join(root, file), "utf8");
const wrong = [];
const expect = (ok, what) => ok || wrong.push(what);

const page = (path) => read(join("dist", path, "index.html"));
const all = Object.values(PATHS).flatMap(Object.values);

// every address on our own site is a file that was built
for (const path of all) {
  const html = page(path);
  const own = /(?:href|src|poster|srcset)="([^"]+)"/g;
  for (const [, value] of html.matchAll(own)) {
    for (const url of value.split(",").map((part) => part.trim().split(" ")[0])) {
      if (!url.startsWith("/")) continue;
      const file = join(root, "dist", url.split(/[?#]/)[0]);
      expect(existsSync(statSync(file, { throwIfNoEntry: false })?.isDirectory() ? join(file, "index.html") : file), `${path}: ${url} is missing`);
    }
  }
  for (const [, url] of html.matchAll(/content="https:\/\/joaca\.beard-brothers\.ro(\/[^"]+\.\w+)"/g)) {
    expect(existsSync(join(root, "dist", url)), `${path}: ${url} (link preview) is missing`);
  }
}

// both languages say the same things, in the same order: the same words' places in
// words.js, and on the pages the same headings, each with as many sentences under it
const shape = (value) => (typeof value === "object" ? Object.entries(value).map(([key, inside]) => [key, shape(inside)]) : 0);
expect(JSON.stringify(shape(WORDS.ro)) === JSON.stringify(shape(WORDS.en)), "words.js: the two languages differ");
for (const [kind, { ro, en }] of Object.entries(PATHS)) {
  const parts = (path) => {
    const body = page(path).split("<body>")[1];
    return body.split(/(?=<(?:section|h[1-3]|footer)\b)/).map((part) => {
      const words = part.replace(/<[^>]*>/g, "");
      const name = part.match(/^<(?:section[^>]* id="\w+"|\w+)/)?.[0];
      return { name, words, size: [name, part.match(/<p\b/g)?.length, words.match(/[.!?](?=[\s”]|$)/g)?.length].join() };
    });
  };
  const [a, b] = [parts(ro), parts(en)];
  const odd = a.findIndex((part, i) => part.size !== b[i]?.size);
  expect(a.length === b.length && odd < 0, `${kind}: the languages differ at "${(a[odd]?.words ?? "the end").trim().split("\n")[0]}"`);
}
for (const path of all) {
  const html = page(path);
  expect(html.match(/<h1\b/g)?.length === 1, `${path}: not exactly one h1`);
  expect(!/\b(oficial|official|copii|kids|children)/i.test(html), `${path}: says official, or for children`);
}

const told = JSON.stringify(WORDS).match(/\b(bronz|argint|aur\b|diamant|silver|gold\b|diamond)/i);
expect(!told, `words.js: "${told?.[0]}" says what the trophies are`);

// the two stores open together and look the same
const missing = Object.keys(STORES).filter((name) => !STORES[name]);
expect(missing.length !== 1, `site.js: the ${missing} address is missing, so the page still says "coming soon"`);
for (const path of Object.values(PATHS.home)) {
  const html = page(path);
  const named = (name) => html.match(name)?.length;
  expect(named(/App.Store/g) === named(/Google.Play/g), `${path}: one store is named more often than the other`);
  expect(!/iPhone|iPad|\biOS|Android/i.test(html), `${path}: speaks of one kind of phone`);
}

// whoever the page may talk to is allowed by the browser rules and named in the privacy page
const rules = JSON.parse(read("vercel.json")).headers[0].headers.find((h) => h.key === "Content-Security-Policy").value;
const hosts = [...rules.match(/connect-src ([^;]+)/)[1].matchAll(/https:\/\/(\S+)/g)].map(([, host]) => host);
const counter = new URL(page("/").match(/data-from="([^"]+)"/)[1]).host;
expect(hosts.includes(counter), `vercel.json does not let the page ask ${counter}`);
for (const path of Object.values(PATHS.privacy)) {
  const html = page(path);
  for (const name of [...hosts, "Vercel Web Analytics", "iCloud", "Game Center", "Apple"]) expect(html.includes(name), `${path} does not name ${name}`);
}

if (wrong.length) {
  console.error(wrong.join("\n"));
  process.exit(1);
}
console.log(`${all.length} pages, ok`);
