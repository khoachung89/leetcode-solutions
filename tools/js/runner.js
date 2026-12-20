"use strict";
// Runs JavaScript (or compiled TypeScript) solutions against tests.json files.
// Usage: node runner.js <manifest.json>
// manifest: [{ "key": "...", "file": "/abs/solution.js", "tests": "/abs/tests.json" }]
// Prints { key: { "results": [...] } | { "error": "..." } } as JSON.
const fs = require("fs");
const S = require("./structures");

function toIn(value, type) {
  if (type === "ListNode") return S.buildList(value);
  if (type === "TreeNode") return S.buildTree(value);
  if (type === "ListNode[]") return value.map((v) => S.buildList(v));
  if (type === "TreeNode[]") return value.map((v) => S.buildTree(v));
  return value;
}

function looksLikeList(v) {
  return v && typeof v === "object" && "val" in v && "next" in v;
}
function looksLikeTree(v) {
  return v && typeof v === "object" && "val" in v && "left" in v && "right" in v;
}

function toOut(value, type) {
  if (value === undefined) return null;
  if (type === "ListNode" || looksLikeList(value)) return S.listToArray(value);
  if (type === "TreeNode" || looksLikeTree(value)) return S.treeToArray(value);
  if (Array.isArray(value)) return value.map((v) => toOut(v, type && type.endsWith("[]") ? type.slice(0, -2) : null));
  if (value instanceof Set) return [...value].map((v) => toOut(v, null));
  if (typeof value === "bigint") return Number(value);
  return value;
}

function runCase(mod, spec, tc) {
  const types = spec.types || {};
  if (spec.design) {
    const out = [];
    let obj = null;
    tc.ops.forEach((op, i) => {
      const args = tc.args[i] || [];
      if (i === 0) {
        const Cls = mod[op];
        if (!Cls) throw new Error("class not exported: " + op);
        obj = new Cls(...args);
        out.push(null);
      } else {
        out.push(toOut(obj[op](...args), null));
      }
    });
    return { ret: out, args: [] };
  }
  const fn = mod[spec.function];
  if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
  const argTypes = types.args || [];
  const args = JSON.parse(JSON.stringify(tc.input)).map((v, i) => toIn(v, argTypes[i]));
  const ret = fn(...args);
  return { ret: toOut(ret, types.return), args: args.map((a, i) => toOut(a, argTypes[i])) };
}

const manifest = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const report = {};
for (const item of manifest) {
  try {
    const spec = JSON.parse(fs.readFileSync(item.tests, "utf8"));
    const mod = require(item.file);
    const results = [];
    for (const tc of spec.cases) {
      try {
        results.push(runCase(mod, spec, tc));
      } catch (e) {
        results.push({ error: String((e && e.stack) || e).split("\n").slice(0, 3).join(" | ") });
      }
    }
    report[item.key] = { results };
  } catch (e) {
    report[item.key] = { error: String((e && e.stack) || e).split("\n").slice(0, 3).join(" | ") };
  }
}
process.stdout.write(JSON.stringify(report));
