const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1493, Longest Subarray of 1's After Deleting One Element. Slide a window that holds at most one 0. That 0 is the element to delete, so the result is always the window length minus one, even when the window holds only 1s. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 0, 1, 1, 1, 0, 0, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 1, 0, 1, 1, 0, 1]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => (r(0, 2) ? 1 : 0))];
  },
  code: [
    ["trái = 0,     số 0 = 0,     tốt nhất = 0", "left = 0,     zeros = 0,     best = 0"],
    ["với phải = 0, 1, …:", "for right = 0, 1, …:"],
    ["    a[phải] là 0:     số 0 + 1", "    a[right] is 0:     zeros + 1"],
    ["    khi có hai số 0:     bỏ bớt từ bên trái", "    while there are two 0s:     drop items from the left"],
    ["    tốt nhất = max(tốt nhất, phải − trái)          (độ dài cửa sổ trừ 1)", "    best = max(best, right − left)          (window length minus 1)"],
    ["trả về tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, T = [], sm = n <= 10; let l = 0, z = 0, answer = 0, bw = [0, 0], blk = 0, run = 0; for (let h = 0; h < n; h++) { const l0 = l; if (!A[h]) z++; while (z > 1) { if (!A[l]) z--; l++; } const up = h - l > answer; if (up || (h === 0)) bw = [l, h]; answer = Math.max(answer, h - l); run = A[h] ? run + 1 : 0; blk = Math.max(blk, run); if (sm) T.push({ l0, l, h, z, up, b: answer }); } const cut = (() => { for (let i = bw[0]; i <= bw[1]; i++) if (!A[i]) return i; return bw[1]; })();
    push(0, ["Phải xoá đúng một phần tử", "Exactly one item must go"], ["Xoá đúng <b>một</b> phần tử của mảng. Đoạn liền nhau <b>toàn số 1</b> dài nhất còn lại dài bao nhiêu?", "Delete exactly <b>one</b> item. How long is the longest stretch of <b>only 1s</b> that remains?"], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], answer ? ["Xoá ô bị gạch, các số 1 hai bên dính vào nhau.", "Delete the crossed item and the 1s around it join up."] : ["Xoá xong không còn số 1 nào.", "After deleting, no 1 is left."], answer ? { l: bw[0], h: bw[1], cut } : {});
    push(1, ["Lấy khối số 1 dài nhất?", "Take the longest block of 1s?"], answer > blk ? [`Khối dài nhất chỉ có <b>${num(blk)}</b>. Xoá một số 0 có thể <b>nối hai khối</b> thành ${num(answer)}.`, `The longest block has only <b>${numE(blk)}</b>. Deleting a 0 can <b>join two blocks</b> into ${numE(answer)}.`] : answer < blk ? [`Khối dài ${num(blk)}, nhưng <b>bắt buộc phải xoá</b> một phần tử nên chỉ còn ${num(answer)}.`, `The block has ${numE(blk)}, but something <b>must be deleted</b>, leaving ${numE(answer)}.`] : ["Ở đây đúng, nhưng xoá một số 0 có thể <b>nối hai khối</b> thành khối dài hơn.", "Fine here, but deleting a 0 can <b>join two blocks</b> into a longer one."], {});
    push(2, ["Tìm đoạn có nhiều nhất một số 0", "Find a stretch with at most one 0"], ["Số 0 đó chính là phần tử bị xoá. Nên chỉ cần tìm <b>cửa sổ dài nhất chứa không quá một số 0</b>, rồi trừ 1.", "That 0 is the item to delete. So find the <b>longest window holding at most one 0</b>, then subtract 1."], { b: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.l > t.l0 ? [`Thêm ${A[t.h]}: hai số 0, co bên trái`, `Add ${A[t.h]}: two 0s, shrink on the left`] : [`Thêm ${A[t.h]}: cửa sổ dài ${t.h - t.l + 1}`, `Add ${A[t.h]}: window of ${t.h - t.l + 1}`], [t.up ? `${t.h - t.l + 1} − 1 = <b>${t.b}</b>, dài hơn trước.` : `${t.h - t.l + 1} − 1 = ${t.h - t.l}, không hơn ${t.b}.`, t.up ? `${t.h - t.l + 1} − 1 = <b>${t.b}</b>, a new best.` : `${t.h - t.l + 1} − 1 = ${t.h - t.l}, no better than ${t.b}.`], { l: t.l, h: t.h, b: t.b, up: t.up, old: t.l0, lines: [1, ...(A[t.h] ? [] : [2]), ...(t.l > t.l0 ? [3] : []), 4] })); else push(2, ["Hai đầu chỉ đi tới", "Both ends only move forward"], ["Mỗi phần tử vào cửa sổ một lần, ra một lần.", "Each item enters the window once and leaves once."], { lines: [1, 2, 3, 4] });
    end([`<b>${num(answer)}</b>`, `<b>${numE(answer)}</b>`], ["Mỗi đầu cửa sổ đi tối đa n bước: <b>O(n)</b>.", "Each end moves at most n steps: <b>O(n)</b>."], ["\"Được bỏ qua tối đa k phần tử xấu\" nghĩa là <b>cửa sổ chứa không quá k</b> phần tử xấu.", "\"May skip up to k bad items\" means a <b>window holding at most k</b> of them."], { ...(answer ? { l: bw[0], h: bw[1], cut } : {}), lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const u = Math.min(46, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 26, w = st.l != null, c = st.cut != null || st.up ? "g2" : "g1"; if (w) g.box("win", (X(st.l) + X(st.h)) / 2, y0, (st.h - st.l + 1) * u, 50, { t: "", r: 10, c, fill: "none", layer: 0, edge: 2.5 }); A.forEach((v, i) => { const inn = w && i >= st.l && i <= st.h; g.box("a" + i, X(i), y0, u - 8, 38, { t: String(v), size: 18, bold: true, r: 7, c: inn ? (v ? c : "red") : v ? "g0" : "line", fill: inn || v ? "tint" : "pane", dim: st.b != null && w && !inn && i < st.l }); }); if (st.cut != null) g.line("ct", X(st.cut) - u / 2 + 6, y0 + 15, X(st.cut) + u / 2 - 6, y0 - 15, { c: "red", w: 3.5, layer: 2 }); y = y0 + 34; if (st.b != null) chips("sc", [g.t(["tốt nhất: ", "best: "]) + st.b], () => (st.up ? "g2!" : "g2"), { size: 15.5, h: 32 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
