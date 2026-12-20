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
  if (type === "NestedInteger") return S.buildNested(value);
  if (type === "NestedInteger[]") return value.map((v) => S.buildNested(v));
  if (type === "QuadNode") return S.buildQuad(value);
  if (type === "NaryNode") return S.buildNary(value);
  if (type === "MultilevelNode") return S.buildMultilevel(value);
  if (type === "Employee[]") return S.buildEmployees(value);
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

function looksLikeQuad(v) {
  return v && typeof v === "object" && "isLeaf" in v && "topLeft" in v;
}
function looksLikeNary(v) {
  return v && typeof v === "object" && "val" in v && "children" in v;
}
function looksLikeMultilevel(v) {
  return v && typeof v === "object" && "val" in v && "prev" in v && "next" in v && "child" in v;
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

// ClonedNode return (with a ClonedTree input): the node of the cloned tree at the target's position,
// read back as its value; any other node fails the case with a reason.
function clonedNodeOut(value, ctx) {
  if (!ctx.cloneTarget) throw new Error('ClonedNode: the return type needs "types": {"input": "ClonedTree"}');
  if (value === null || value === undefined) return null;
  const { want, k } = ctx.cloneTarget;
  if (value === want) return value.val;
  if (S.treeNodes(ctx.tree).includes(value)) throw new Error("returned a node of the original tree, not of the cloned tree");
  const i = S.treeNodes(ctx.clone).indexOf(value);
  if (i >= 0)
    throw new Error("returned the cloned tree's node at level-order position " + i + " (value " + value.val +
      "), want position " + k + ", where target is in the original");
  throw new Error("returned node is not a node of the cloned tree");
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
  if (type === "ClonedNode") return clonedNodeOut(value, ctx);
  if (type === "ListAndNode") return S.listToArray(ctx.listHead);
  if (type === "Ignored") return null;
  if (value === undefined) return null;
  if (type === "NestedInteger" || S.looksLikeNested(value)) return S.nestedToJson(value);
  if (type === "TreeLinkNode") return S.linkTreeToArray(value);
  if (type === "QuadNode" || looksLikeQuad(value)) return S.quadToArray(value);
  if (type === "NaryNode" || looksLikeNary(value)) return S.naryToArray(value);
  if (type === "MultilevelNode" || looksLikeMultilevel(value)) return S.multilevelToArray(value);
  if (S.looksLikeEmployee(value)) return S.employeeToArray(value);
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

const PSEUDO_LIMIT = 1000000; // most items a $drain may produce / calls a $sample may make

// $drain: call hasNext()/next() until hasNext() is false (LeetCode's driver for iterator problems) and
// return the produced list; args are optional method names [hasNext, next].
// $sample: args [method, count, ...methodArgs]; call the method count times and return a histogram
// [[value, times], ...] of the converted results (judged with $distribution and friends).
// With method "$seq" the rest of the args are calls [method, ...args]: each of the count rounds runs
// them all (seq below) and the histogram counts the resulting lists.
// $seq: args [[method, ...args], ...]; run the calls in order and return the list of their converted
// results, leaving out calls whose method's return type is "Ignored" (such as reset).
function seq(obj, calls, methods, ctx, results) {
  if (!Array.isArray(calls) || !calls.every((c) => Array.isArray(c) && c.length && typeof c[0] === "string"))
    throw new Error("$seq: args must be a list of calls [method, ...args]");
  const got = [];
  for (const call of calls) {
    const mt = methods[call[0]] || {};
    const args = buildArgs(JSON.parse(JSON.stringify(call.slice(1))), mt.args, ctx, results);
    const r = obj[call[0]](...args);
    if (mt.return !== "Ignored") got.push(toOut(r, mt.return || null, ctx));
  }
  return got;
}

function pseudoOp(obj, op, raw, methods, ctx, results) {
  if (op === "$seq") return seq(obj, raw, methods, ctx, results);
  if (op === "$drain") {
    const hasName = raw[0] || "hasNext";
    const nextName = raw[1] || "next";
    const rt = (methods[nextName] || {}).return || null;
    const got = [];
    while (obj[hasName]()) {
      got.push(toOut(obj[nextName](), rt, ctx));
      if (got.length > PSEUDO_LIMIT) throw new Error("$drain: more than " + PSEUDO_LIMIT + " items (hasNext never false?)");
    }
    return got;
  }
  const [name, count, ...margs] = raw;
  if (!(count > 0 && count <= PSEUDO_LIMIT)) throw new Error("$sample: count must be in 1.." + PSEUDO_LIMIT);
  if (name === "$seq" && count * Math.max(1, margs.length) > PSEUDO_LIMIT)
    throw new Error("$sample of $seq: count * calls must be at most " + PSEUDO_LIMIT);
  const mt = methods[name] || {};
  const hist = new Map();
  for (let k = 0; k < count; k++) {
    let v;
    if (name === "$seq") v = seq(obj, margs, methods, ctx, results);
    else {
      const args = buildArgs(JSON.parse(JSON.stringify(margs)), mt.args, ctx, results);
      v = toOut(obj[name](...args), mt.return || null, ctx);
    }
    const key = JSON.stringify(v === undefined ? null : v);
    if (hist.has(key)) hist.get(key)[1]++;
    else hist.set(key, [v === undefined ? null : v, 1]);
  }
  return [...hist.values()];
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
      if (op === "$drain" || op === "$sample" || op === "$seq") {
        results.push(null);
        out.push(pseudoOp(obj, op, JSON.parse(JSON.stringify(tc.args[i] || [])), methods, ctx, results));
        return;
      }
      const isCtor = i === 0 || op === tc.ops[0]; // the class name again builds a fresh object
      const mt = isCtor ? { args: types.ctor } : methods[op] || {};
      const args = buildArgs(JSON.parse(JSON.stringify(tc.args[i] || [])), mt.args, ctx, results);
      if (isCtor) {
        const Cls = mod[op];
        const methodOps = tc.ops.filter((o) => o !== tc.ops[0] && o[0] !== "$");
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
  let globalName = null;
  if (types.input === "IntersectLists") {
    const built = S.buildIntersectLists(JSON.parse(JSON.stringify(tc.input)));
    ctx.intersect = built.shared;
    args = [built.headA, built.headB];
    argTypes = ["ListNode", "ListNode"];
  } else if (types.input === "ClonedTree") {
    // LeetCode 1379: [tree, target] -> getTargetCopy(original, cloned, target)
    const built = S.buildClonedTree(JSON.parse(JSON.stringify(tc.input)));
    ctx.tree = built.original;
    ctx.clone = built.cloned;
    ctx.cloneTarget = { want: built.want, k: built.k };
    args = [built.original, built.cloned, built.node];
    argTypes = ["TreeNode", "TreeNode", "TreeNodeRef"];
  } else if (types.input === "ListAndNode") {
    const built = S.buildListAndNode(tc.input);
    ctx.listHead = built.head;
    args = [built.node];
    argTypes = ["ListAndNode"];
  } else if (types.input === "BadVersion") {
    const { n, bad } = S.checkBadVersion(tc.input);
    calls = { count: 0, name: "isBadVersion" };
    const limit = S.interactiveCallLimit(n);
    const isBadVersion = (version) => {
      // stop a linear scan at once instead of letting it run
      if (++calls.count > limit) throw new Error("isBadVersion called more than " + limit + " times");
      return version >= bad;
    };
    // LeetCode's JS/TS form is the factory solution(isBadVersion) returning the function;
    // a plain exported function may call a global isBadVersion instead.
    if (typeof mod.solution === "function") fn = mod.solution(isBadVersion);
    else {
      globalThis.isBadVersion = isBadVersion;
      globalName = "isBadVersion";
    }
    args = [n];
    argTypes = [null];
  } else if (types.input === "GuessGame") {
    const { n, pick } = S.checkGuessGame(tc.input);
    calls = { count: 0, name: "guess" };
    const limit = S.interactiveCallLimit(n);
    const guess = (num) => {
      // stop a linear scan at once instead of letting it run
      if (++calls.count > limit) throw new Error("guess called more than " + limit + " times");
      return num > pick ? -1 : num < pick ? 1 : 0;
    };
    // LeetCode's JS/TS form calls a global guess; a factory solution(guess) is also accepted.
    if (typeof mod.solution === "function") fn = mod.solution(guess);
    else {
      globalThis.guess = guess;
      globalName = "guess";
    }
    args = [n];
    argTypes = [null];
  } else if (types.input === "Rand7") {
    return runRand7(mod, spec, tc);
  } else if (types.input === "Master") {
    const [words, secret, allowed] = JSON.parse(JSON.stringify(tc.input));
    const master = new S.Master(words.slice(), secret, allowed);
    if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
    fn(words, master); // findSecretWord returns nothing: the result is LeetCode's verdict
    return { ret: master.verdict(), args: [words, null] };
  } else if (types.input === "MountainArray") {
    // LeetCode 1095: [target, arr] -> findInMountainArray(target, mountainArr)
    const [target, arr] = JSON.parse(JSON.stringify(tc.input));
    args = [target, new S.MountainArray(arr)];
    argTypes = [null, "Ignored"];
  } else if (types.input === "CustomFunction") {
    // LeetCode 1237: [function_id, z] -> findSolution(customfunction, z)
    const { functionId, z } = S.checkCustomFunction(tc.input);
    args = [new S.CustomFunction(functionId), z];
    argTypes = ["Ignored", null];
  } else {
    args = buildArgs(JSON.parse(JSON.stringify(tc.input)), argTypes, ctx, null);
  }
  if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
  let ret;
  try {
    ret = fn(...args);
  } finally {
    if (globalName) delete globalThis[globalName];
  }
  if (calls) {
    const limit = S.interactiveCallLimit(args[0]);
    if (calls.count > limit) throw new Error(calls.name + " called " + calls.count + " times, limit " + limit);
  }
  const retOut = toOut(ret, types.return, ctx);
  // arguments are read back without the deep-copy check
  const argCtx = { inputs: new Set(), cycle: ctx.cycle, tree: ctx.tree, listHead: ctx.listHead };
  return { ret: retOut, args: args.map((a, i) => toOut(a, argTypes[i], argCtx)) };
}

// LeetCode 470: rand7() is a global (or passed to an exported factory solution(rand7)); the exported
// function (or, if the module exports a class Solution, its method on one object) is called n times.
// The result is a histogram [[value, times], ...] like a $sample op.
function runRand7(mod, spec, tc) {
  const n = tc.input[0];
  if (!(n > 0 && n <= PSEUDO_LIMIT)) throw new Error("Rand7: n must be in 1.." + PSEUDO_LIMIT);
  const limit = S.rand7CallLimit(n);
  let calls = 0;
  const rand7 = () => {
    // stop an endless rejection loop at once
    if (++calls > limit) throw new Error("rand7 called more than " + limit + " times for " + n + " calls");
    return Math.floor(Math.random() * 7) + 1;
  };
  let fn;
  if (typeof mod.solution === "function") fn = mod.solution(rand7);
  else if (typeof mod[spec.function] === "function") fn = mod[spec.function];
  else if (typeof mod.Solution === "function") {
    const obj = new mod.Solution();
    fn = () => obj[spec.function]();
  }
  if (typeof fn !== "function") throw new Error("function not exported: " + spec.function);
  const hist = new Map();
  globalThis.rand7 = rand7;
  try {
    for (let k = 0; k < n; k++) {
      const v = toOut(fn(), null, null);
      const key = JSON.stringify(v === undefined ? null : v);
      if (hist.has(key)) hist.get(key)[1]++;
      else hist.set(key, [v === undefined ? null : v, 1]);
    }
  } finally {
    delete globalThis.rand7;
  }
  if (calls < n) throw new Error("rand7 called " + calls + " times for " + n + " calls: the result must come from rand7");
  return { ret: [...hist.values()], args: [] };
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
