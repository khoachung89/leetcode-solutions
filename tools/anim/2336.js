const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2336, Smallest Number in Infinite Set. The untouched part is always an endless tail, so a single counter holds it. Only the few numbers that came back need a heap, and they are all smaller than the tail. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["SmallestInfiniteSet", "popSmallest", "popSmallest", "popSmallest", "popSmallest", "addBack", "addBack", "popSmallest", "addBack", "popSmallest", "popSmallest"], [[], [], [], [], [], [3], [1], [], [7], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["SmallestInfiniteSet", "addBack", "popSmallest", "popSmallest", "popSmallest", "addBack", "popSmallest", "popSmallest", "popSmallest"], [[], [2], [], [], [], [1], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const o = ["SmallestInfiniteSet"], a = [[]]; for (let q = r(6, 10); q--;) { if (r(0, 2)) { o.push("popSmallest"); a.push([]); } else { o.push("addBack"); a.push([r(1, 7)]); } } return [o, a];
  },
  code: [
    ["next = 1          (mọi số từ next trở đi vẫn còn)", "next = 1          (every number from next on is still there)"],
    ["heap = các số nhỏ hơn next đã được trả lại", "heap = numbers below next that were added back"],
    ["popSmallest:", "popSmallest:"],
    ["    heap có số:   lấy số nhỏ nhất của heap", "    heap not empty:   take its smallest"],
    ["    heap trống:   lấy next,     next += 1", "    heap empty:   take next,     next += 1"],
    ["addBack(x):   x < next và chưa có trong heap thì đẩy x vào heap", "addBack(x):   if x < next and not in the heap, push x"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let nx = 1; const H = [], answer = [], log = []; let mxn = 10; args.forEach((v) => { if (v.length) mxn = Math.max(mxn, v[0]); }); const sm = mxn <= 14 && ops.length <= 16, sn = (x) => ({ nx, H: [...H], ...x });
    ops.forEach((op, q) => { const put = (x) => log.length < 18 && log.push(sn({ q, op, ...x })); if (!q) { answer.push(null); return; } if (op === "popSmallest") { if (H.length) { const x = H.shift(); answer.push(x); put({ x, fh: true }); } else { answer.push(nx); nx++; put({ x: nx - 1 }); } } else { const x = args[q][0]; answer.push(null); if (x < nx && !H.includes(x)) { H.push(x); H.sort((a, b) => a - b); put({ x, ok: true }); } else put({ x, dup: x < nx }); } });
    const e0 = { q: 0, nx: 1, H: [] };
    push(0, ["Một tập chứa mọi số 1, 2, 3, …", "A set holding all of 1, 2, 3, …"], ["<b>popSmallest</b> lấy ra số nhỏ nhất đang có. <b>addBack</b> trả một số lại vào tập.", "<b>popSmallest</b> takes out the smallest number present. <b>addBack</b> puts a number back."], e0);
    push(1, ["Lưu cả tập?", "Store the whole set?"], ["Tập <b>vô hạn</b>, không lưu hết được. Mà quét từ 1 mỗi lần thì chậm.", "It is <b>endless</b>, so it cannot be stored. And scanning from 1 each time is slow."], e0);
    push(2, ["Phần chưa đụng tới luôn là một cái đuôi", "The untouched part is always a tail"], ["Ta chỉ lấy số nhỏ nhất, nên từ <b>next</b> trở đi còn nguyên. Các số trả lại đều <b>nhỏ hơn next</b>.", "We only take the smallest, so everything from <b>next</b> on is intact. Returned numbers are all <b>below next</b>."], { ...e0, lines: [0, 1] });
    log.forEach((l) => push(2, l.op === "popSmallest" ? [`Lấy ra ${num(l.x)}`, `Take out ${numE(l.x)}`] : [`Trả lại ${num(l.x)}`, `Put back ${numE(l.x)}`], l.op === "popSmallest" ? (l.fh ? ["Heap có số, mà số trong heap luôn <b>nhỏ hơn next</b>: lấy từ heap.", "The heap has numbers, always <b>below next</b>: take from the heap."] : [`Heap trống: lấy next, rồi next thành <b>${num(l.nx)}</b>.`, `The heap is empty: take next, which becomes <b>${numE(l.nx)}</b>.`]) : l.ok ? [`${num(l.x)} nhỏ hơn next (${num(l.nx)}) nên đẩy vào heap.`, `${numE(l.x)} is below next (${numE(l.nx)}), so push it on the heap.`] : l.dup ? ["Đã có trong heap rồi: <b>không làm gì</b>.", "Already in the heap: <b>do nothing</b>."] : [`${num(l.x)} vẫn còn trong đuôi: <b>không làm gì</b>.`, `${numE(l.x)} is still in the tail: <b>do nothing</b>.`], { ...l, lines: l.op === "popSmallest" ? (l.fh ? [2, 3] : [2, 4]) : [5] }));
    end(["Mọi lệnh đã có câu trả lời.", "Every call is answered."], ["Mỗi lệnh đụng heap một lần: <b>O(log n)</b>.", "Each call touches the heap once: <b>O(log n)</b>."], ["Thứ vô hạn nhưng <b>đều đặn</b>? Chỉ cần một con số.", "Endless but <b>regular</b>? One number is enough."], sn({ q: 99 }));
    return { answer, steps, ops, args, sm, mxn };
  },

  draw(st, g, { ops, args, sm, mxn, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const m = Math.max(mxn, st.nx); if (sm) { const cw = Math.min(34, (W - 30) / m), x0 = W / 2 - 10 - (cw * m) / 2, X = (v) => x0 + (v - 0.5) * cw, yc = y + 18; for (let v = 1; v <= m; v++) { const tail = v >= st.nx, inH = st.H.includes(v), pop = st.op === "popSmallest" && st.x === v, ad = st.op === "addBack" && st.x === v; g.box("v" + v, X(v), yc, cw - 4, 30, { t: String(v), size: Math.min(15, cw * 0.48), bold: true, r: 6, c: pop ? "red" : inH ? "g1" : tail ? "g0" : "soft", fill: pop || inH || tail ? "tint" : "none", dash: !tail && !inH, on: pop || ad }); } g.text("dots", x0 + cw * m + 10, yc, "…", { size: 16, bold: true, c: "g0" }); if (st.nx <= m) { const nxX = X(st.nx); g.line("np", nxX, yc + 38, nxX, yc + 18, { c: "g0", w: 2.4, arrow: true }); g.text("nt", Math.max(26, nxX), yc + 47, "next = " + st.nx, { size: 13, bold: true, c: "g0" }); } y = yc + 60; } else chips("nx", ["next = " + st.nx], () => "g0", { size: 14 });
    note("hn", ["heap: các số đã trả lại, nhỏ nhất bên trái", "heap: numbers put back, smallest left"], { size: 13 }); chips("h", st.H.length ? st.H.map(String) : [["trống", "empty"]], (_, i) => (!st.H.length ? "-" : "g1" + (st.ok && st.H[i] === st.x ? "!" : "")), { size: 14, h: 27, min: 32 });
    note("cn", ["các lệnh", "the calls"], { size: 13 }); chips("c", ops.slice(1, 13).map((o, i) => { const dn = st.q >= i + 1; return o === "popSmallest" ? [`lấy${dn ? " " + answer[i + 1] : ""}`, `pop${dn ? " " + answer[i + 1] : ""}`] : [`trả ${args[i + 1][0]}`, `add ${args[i + 1][0]}`]; }), (_, i) => (i + 1 === st.q ? "g3!" : st.q > i + 1 ? "g3" : "-"), { size: 13, h: 25 });
    g.text("floor", 0, y, "");
  },
};
