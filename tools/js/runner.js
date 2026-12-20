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
  if (type === "TreeNodeRef") return S.findTreeNode(ctx.tree, value);
  if (type === "Iterator") return new S.Iterator(value);
  return value;
}

// Convert one call's JSON arguments. TreeNodeRef arguments are resolved last, in the first TreeNode
// argument built for this call (or earlier in a design case). {"$ret": i} is replaced by the raw
// value op i returned (design cases only).
function buildArgs(raw, types, ctx, results) {
  types = types || [];
  const args = new Array(raw.length).fill(null);
  raw.forEach((v, j) => {
    const isRet = results && v && typeof v === "object" && !Array.isArray(v) &&
      Object.keys(v).length === 1 && "$ret" in v;
    if (isRet) args[j] = results[v.$ret];
    else if (types[j] !== "TreeNodeRef") {
      args[j] = toIn(v, types[j], ctx);
      if (types[j] === "TreeNode" && ctx.tree === undefined) ctx.tree = args[j];
    }
  });
  raw.forEach((v, j) => {
    if (types[j] === "TreeNodeRef") args[j] = toIn(v, "TreeNodeRef", ctx);
  });
  return args;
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
  if (type === "TreeNodeRef") {
    if (value === null || value === undefined) return null;
    if (!S.treeNodes(ctx.tree).includes(value)) throw new Error("returned node is not a node of the input tree");
    return value.val;
  }
  if (type === "ListAndNode") return S.listToArray(ctx.listHead);
  if (type === "Ignored") return null;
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
    const results = [];
    let obj = null;
    const ctx = { inputs: new Set(), cycle: null };
    const methods = types.methods || {};
    tc.ops.forEach((op, i) => {
      const isCtor = i === 0 || op === tc.ops[0]; // the class name again builds a fresh object
      const mt = isCtor ? { args: types.ctor } : methods[op] || {};
      const args = buildArgs(JSON.parse(JSON.stringify(tc.args[i] || [])), mt.args, ctx, results);
      if (isCtor) {
        const Cls = mod[op];
        const methodOps = tc.ops.filter((o) => o !== tc.ops[0]);
        if (Cls) obj = new Cls(...args);
        // LeetCode's JS/TS form of some codec problems (297, 449) is plain functions, not a class:
        // when the class is not exported but every method is an exported function, call those.
        else if (methodOps.length && methodOps.every((o) => typeof mod[o] === "function")) obj = mod;
        else throw new Error("class not exported: " + op);
        results.push(null);
        out.push(null);
      } else {
        const r = obj[op](...args);
        results.push(r);
        out.push(toOut(r, mt.return || null, ctx));
      }
    });
    return { ret: out, args: [] };
  }
  let fn = mod[spec.function];
  let argTypes = types.args || [];
  const ctx = { inputs: new Set(), cycle: null, intersect: null };
  let args;
  let calls = null;
  if (types.input === "IntersectLists") {
    const built = S.buildIntersectLists(JSON.parse(JSON.stringify(tc.input)));
    ctx.intersect = built.shared;
    args = [built.headA, built.headB];
    argTypes = ["ListNode", "ListNode"];
  } else if (types.input === "ListAndNode") {
    const built = S.buildListAndNode(tc.input);
    ctx.listHead = built.head;
    args = [built.node];
    argTypes = ["ListAndNode"];
  } else if (types.input === "BadVersion") {
    const { n, bad } = S.checkBadVersion(tc.input);
    calls = { count: 0 };
    const isBadVersion = (version) => {
      calls.count++;
      return version >= bad;
    };
    // LeetCode's JS/TS form is the factory solution(isBadVersion) returning the function;
    // a plain exported function may call a global isBadVersion instead.
    if (typeof mod.solution === "function") fn = mod.solution(isBadVersion);
    else globalThis.isBadVersion = isBadVersion;
    args = [n];
    argTypes = [null];
  } else {
    args = buildArgs(JSON.parse(JSON.stringify(tc.input)), argTypes, ctx, null);
  }
  if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
  const ret = fn(...args);
  if (calls) {
    delete globalThis.isBadVersion;
    const limit = S.badVersionCallLimit(args[0]);
    if (calls.count > limit) throw new Error("isBadVersion called " + calls.count + " times, limit " + limit);
  }
  const retOut = toOut(ret, types.return, ctx);
  // arguments are read back without the deep-copy check
  const argCtx = { inputs: new Set(), cycle: ctx.cycle, tree: ctx.tree, listHead: ctx.listHead };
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
