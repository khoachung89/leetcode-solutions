const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 958, Check Completeness of a Binary Tree. Read the slots level by level, empty ones too. In a complete tree the first gap is the end: a real node after a gap gives it away. Viewers play, pause, step or scrub, switch language, change speed and try random small trees, complete or with a hole.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 3, 8, 1, 4, null, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6]] },
    ex1: { name: ["Thiếu ở tầng áp chót", "A hole one level up"], input: [[1, 2, 3, 4, null, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 12), a = arr(n, () => r(1, 30)); for (let q = r(0, 2); q--;) { const j = r(Math.floor(n / 2), n - 1); if (j) a[j] = null; } while (a.at(-1) === null) a.pop(); return [a];
  },
  code: [
    ["hàng đợi = [gốc],     đã gặp chỗ trống = sai", "queue = [root],     seen a gap = false"],
    ["chừng nào hàng đợi còn:", "while the queue is not empty:"],
    ["    lấy đầu hàng ra", "    take the front one"],
    ["    là chỗ trống:     đã gặp chỗ trống = đúng", "    it is a gap:     seen a gap = true"],
    ["    là nút mà đã gặp chỗ trống:     trả về sai", "    it is a node but a gap was seen:     return false"],
    ["    là nút:     xếp con trái,     con phải vào hàng (cả khi trống)", "    it is a node:     queue its left and right child (even if missing)"],
    ["trả về đúng", "return true"],
  ],

  record([L]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = [{ v: L[0], s: 1 }], q0 = [0]; for (let i = 1, h = 0; i < L.length; h++) for (let s = 0; s < 2; s++) if (i < L.length) { if (L[i] !== null) { N.push({ v: L[i], s: N[q0[h]].s * 2 + s }); q0.push(N.length - 1); } i++; }
    const n = N.length, at = new Map(N.map((t) => [t.s, t.v])), mxs = Math.max(...N.map((t) => t.s)), D = Math.floor(Math.log2(mxs)) + 1, sm = D <= 4, O = [], S = []; let q = [1], gap = 0, answer = true; while (q.length) { const s = q.shift(), nd = at.has(s); O.push(s); if (!nd) { const f = !gap; if (!gap) gap = s; S.push({ s, g: 1, f }); if (q.every((x) => !at.has(x))) break; continue; } if (gap) { answer = false; S.push({ s, bad: 1 }); break; } q.push(2 * s, 2 * s + 1); S.push({ s }); } const cnt = Array.from({ length: D }, (_, d) => N.filter((t) => Math.floor(Math.log2(t.s)) === d).length), full = cnt.slice(0, D - 1).every((c, d) => c === 2 ** d), bs = S.find((s) => s.bad);
    push(0, ["Cây có đầy đủ không?", "Is the tree complete?"], ["Mọi tầng phải kín, riêng tầng cuối được thiếu nhưng các nút phải <b>dồn hết về bên trái</b>.", "Every level must be full; only the last may be short, and its nodes must be <b>packed to the left</b>."], { k: 0 });
    push(0, answer ? ["Có, đầy đủ", "Yes, complete"] : ["Không, có lỗ hổng", "No, there is a hole"], [answer ? "Các nút chiếm liền một mạch từ chỗ 1." : `Nút ${num(at.get(bs.s))} đứng sau một chỗ trống.`, answer ? "The nodes fill the slots from number 1 on with no break." : `Node ${numE(at.get(bs.s))} comes after an empty slot.`], { k: 0, h: answer ? null : gap, b: answer ? null : bs.s, gs: 1 });
    push(1, ["Đếm nút từng tầng?", "Count the nodes per level?"], [`Các tầng có ${cnt.join(", ")} nút. ${full && !answer ? "Mọi tầng trên đều kín, nhưng <b>vẫn sai</b>: tầng cuối không dồn trái." : full ? "Tầng trên kín, nhưng đếm thì không biết tầng cuối có dồn trái hay không." : "Tầng trên đã hở nên biết ngay là không, nhưng đếm thì không thấy được lỗ hổng ở tầng cuối."}`, `The levels hold ${cnt.join(", ")}. ${full && !answer ? "All upper levels are full, yet it is <b>still not complete</b>: the last is not packed left." : full ? "The upper levels are full, but counting cannot tell if the last is packed left." : "An upper level is short, so the answer is no; but counting cannot see a hole in the last level."}`], { k: 0 });
    push(2, ["Đọc theo thứ tự chỗ ngồi", "Read the slots in order"], ["Đánh số chỗ từ trên xuống, trái sang phải. Đầy đủ nghĩa là các nút ngồi <b>liền một mạch</b>. Vậy sau chỗ trống đầu tiên không được có nút nào.", "Number the slots from top to bottom, left to right. Complete means the nodes sit <b>without a break</b>, so nothing may follow the first gap."], { k: 0, gs: 1, lines: [0] });
    if (sm) S.forEach((t, k) => push(2, t.bad ? [`Chỗ ${t.s}: có nút ${at.get(t.s)} sau chỗ trống`, `Slot ${t.s}: node ${at.get(t.s)} after a gap`] : t.g ? [`Chỗ ${t.s}: trống`, `Slot ${t.s}: empty`] : [`Chỗ ${t.s}: nút ${at.get(t.s)}`, `Slot ${t.s}: node ${at.get(t.s)}`], t.bad ? [`Chỗ ${gap} đã trống mà ở đây lại có nút: <b>sai</b>, dừng luôn.`, `Slot ${gap} was empty, but here is a node: <b>false</b>, stop.`] : t.g ? [t.f ? "Chỗ trống đầu tiên. Từ đây trở đi <b>phải trống hết</b>." : "Lại trống, vẫn ổn.", t.f ? "The first gap. From here on <b>everything must be empty</b>." : "Empty again, still fine."] : ["Chưa gặp chỗ trống nào. Xếp hai con vào hàng, kể cả khi thiếu.", "No gap so far. Queue both children, even missing ones."], { k: k + 1, u: t.s, gs: 1, bad: t.bad, lines: t.bad ? [2, 4] : t.g ? [2, 3] : [2, 5] })); else push(2, ["Đi theo từng tầng", "Go level by level"], [`${num(n)} nút.`, `${numE(n)} nodes.`], { k: 0, lines: [1, 2, 3, 4, 5] });
    end([answer ? "<b>true</b>: sau chỗ trống đầu tiên không còn nút nào." : "<b>false</b>: có nút đứng sau chỗ trống.", answer ? "<b>true</b>: no node after the first gap." : "<b>false</b>: a node stands after a gap."], ["Mỗi nút và mỗi chỗ trống xem một lần: <b>O(n)</b>.", "Each node and gap is seen once: <b>O(n)</b>."], ["Điều kiện về hình dạng, đọc đúng thứ tự, chỉ còn là <b>\"trống rồi thì trống luôn\"</b>.", "Read in the right order, a rule about shape becomes <b>\"once empty, always empty\"</b>."], { k: S.length, gs: 1, h: answer ? null : gap, b: answer ? null : bs.s });
    return { answer, steps, T: sm ? N : [], O: sm ? O : [], gap, D, sm, answer };
  },

  draw(st, g, { T, O, gap, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(cây quá cao để vẽ)", "(tree too tall to draw)"]); else { const at = new Map(T.map((t) => [t.s, t.v])), w = Math.min(W - 12, 2 ** (D - 1) * 62), r = Math.min(16, w / 2 ** D - 2), y0 = y + r + 4, dp = (s) => Math.floor(Math.log2(s)), X = (s) => W / 2 - w / 2 + ((s - 2 ** dp(s) + 0.5) * w) / 2 ** dp(s), Y = (s) => y0 + dp(s) * 60, dn = new Set(O.slice(0, st.k)); for (let s = 1; s < 2 ** D; s++) { const nd = at.has(s), gp = st.gs && !nd && (s === 1 || at.has(s >> 1)); if (!nd && !gp) continue; if (s > 1) g.line("e" + s, X(s), Y(s), X(s >> 1), Y(s >> 1), { c: nd ? "soft" : "line", w: nd ? 1.8 : 1.3, dash: !nd, layer: 0 }); g.box("n" + s, X(s), Y(s), 2 * r, 2 * r, { t: nd ? String(at.get(s)) : "", size: Math.max(11, Math.min(15, r)), bold: true, r, c: (st.bad && st.u === s) || st.b === s ? "red" : st.h === s ? "red" : dn.has(s) ? (nd ? "g2" : "g1") : nd ? "soft" : "line", fill: nd && (dn.has(s) || st.b === s) ? "tint" : "pane", dash: !nd, on: st.u === s || st.b === s }); if (st.gs) g.text("s" + s, X(s), Y(s) + r + 9, String(s), { size: 11.5, c: st.u === s ? "ink" : "soft", bold: st.u === s }); } y = y0 + (D - 1) * 60 + r + 24; if (st.k) { chips("q", O.slice(0, st.k).map((s) => (at.has(s) ? String(at.get(s)) : "–")), (v, i) => (O[i] === (st.bad ? st.u : st.b) ? "red!" : at.has(O[i]) ? "g2" : "g1~"), { size: 13.5, h: 26 }); note("lg", ["thứ tự đọc, – là chỗ trống", "reading order, – is a gap"], { size: 12.5, c: "soft" }); } }
    if (st.done) ans(answer ? ["true: đầy đủ", "true: complete"] : ["false: có lỗ hổng", "false: has a hole"]);
    g.text("floor", 0, y, "");
  },
};
