"use strict";
// Runs JavaScript (or compiled TypeScript) solutions against tests.json files.
// Usage: node runner.js <manifest.json>
// manifest: [{ "key": "...", "file": "/abs/solution.js", "tests": "/abs/tests.json" }]
// Prints { key: { "results": [...] } | { "error": "..." } } as JSON.
const fs = require("fs");
const S = require("./structures");

function toIn(value, type, ctx) {
  if (type === "ListNode") return S.buildList(value);
  if (type === "TreeNode") return S.buildTree(value);
  if (type === "ListNode[]") return value.map((v) => S.buildList(v));
  if (type === "TreeNode[]") return value.map((v) => S.buildTree(v));
  if (type === "TreeLinkNode") return S.buildTree(value, S.TreeLinkNode);
  if (type === "RandomListNode") {
    const head = S.buildRandomList(value);
    for (const n of S.randomListNodes(head)) ctx.inputs.add(n);
    return head;
  }
  if (type === "GraphNode") {
    const node = S.buildGraph(value);
    for (const n of S.graphNodes(node)) ctx.inputs.add(n);
    return node;
  }
  if (type === "CycleList") {
    const { head, nodes } = S.buildCycleList(value);
    if (!ctx.cycle) ctx.cycle = nodes;
    return head;
  }
  return value;
}

function looksLikeList(v) {
  return v && typeof v === "object" && "val" in v && "next" in v;
}
function looksLikeTree(v) {
  return v && typeof v === "object" && "val" in v && "left" in v && "right" in v;
}

function checkDeepCopy(nodes, ctx) {
  for (const n of nodes) {
    if (ctx.inputs.has(n)) throw new Error("not a deep copy: the result reuses a node of the input");
  }
}

function toOut(value, type, ctx) {
  ctx = ctx || { inputs: new Set(), cycle: null };
  if (type === "CycleList") return S.cycleListToArray(ctx.cycle);
  if (type === "ListNodeIndex") {
    if (value === null || value === undefined) return -1;
    const i = (ctx.cycle || []).indexOf(value);
    if (i < 0) throw new Error("returned node is not a node of the input list");
    return i;
  }
  if (type === "IntersectNode") {
    if (value === null || value === undefined) return null;
    if (value === ctx.intersect) return value.val;
    throw new Error("returned node is not the node shared by both input lists");
  }
  if (value === undefined) return null;
  if (type === "TreeLinkNode") return S.linkTreeToArray(value);
  if (type === "RandomListNode") {
    checkDeepCopy(S.randomListNodes(value), ctx);
    return S.randomListToArray(value);
  }
  if (type === "GraphNode") {
    checkDeepCopy(S.graphNodes(value), ctx);
    return S.graphToArray(value);
  }
  if (type === "ListNode" || looksLikeList(value)) return S.listToArray(value);
  if (type === "TreeNode" || looksLikeTree(value)) return S.treeToArray(value);
  if (Array.isArray(value)) return value.map((v) => toOut(v, type && type.endsWith("[]") ? type.slice(0, -2) : null, ctx));
  if (value instanceof Set) return [...value].map((v) => toOut(v, null, ctx));
  if (typeof value === "bigint") return Number(value);
  return value;
}

function runCase(mod, spec, tc) {
  const types = spec.types || {};
  if (spec.design) {
    const out = [];
    let obj = null;
    const ctx = { inputs: new Set(), cycle: null };
    const methods = types.methods || {};
    tc.ops.forEach((op, i) => {
      const mt = i === 0 ? { args: types.ctor } : methods[op] || {};
      const at = mt.args || [];
      const args = JSON.parse(JSON.stringify(tc.args[i] || [])).map((v, j) => toIn(v, at[j], ctx));
      if (i === 0) {
        const Cls = mod[op];
        if (!Cls) throw new Error("class not exported: " + op);
        obj = new Cls(...args);
        out.push(null);
      } else {
        out.push(toOut(obj[op](...args), mt.return || null, ctx));
      }
    });
    return { ret: out, args: [] };
  }
  const fn = mod[spec.function];
  if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
  let argTypes = types.args || [];
  const ctx = { inputs: new Set(), cycle: null, intersect: null };
  let args;
  if (types.input === "IntersectLists") {
    const built = S.buildIntersectLists(JSON.parse(JSON.stringify(tc.input)));
    ctx.intersect = built.shared;
    args = [built.headA, built.headB];
    argTypes = ["ListNode", "ListNode"];
  } else {
    args = JSON.parse(JSON.stringify(tc.input)).map((v, i) => toIn(v, argTypes[i], ctx));
  }
  const ret = fn(...args);
  const retOut = toOut(ret, types.return, ctx);
  const argCtx = { inputs: new Set(), cycle: ctx.cycle }; // arguments are read back without the deep-copy check
  return { ret: retOut, args: args.map((a, i) => toOut(a, argTypes[i], argCtx)) };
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
