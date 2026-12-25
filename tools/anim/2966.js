const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2966, Divide Array Into Arrays With Max Difference. After sorting, the smallest number needs two partners and the two next ones are the closest possible. So cut the sorted array into triples; if one is too wide, no other split can help. Viewers play, pause, step or scrub, switch language, change speed and try random arrays whose length is a multiple of three.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 1, 9, 4, 2, 8, 5, 5], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 4, 8, 7, 9, 3, 5, 1], 2] },
    ex1: { name: ["Không chia được", "It cannot be divided"], input: [[2, 4, 2, 2, 5, 2], 2] },
  },
  raw: (x) => x,
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(3 * r(1, 3), () => r(1, 9)), r(1, 5)];
  },
  code: [
    ["xếp dãy tăng dần", "sort the array"],
    ["với mỗi ba số liên tiếp s[i], s[i + 1], s[i + 2]:", "for every three in a row s[i], s[i + 1], s[i + 2]:"],
    ["    s[i + 2] − s[i] > k:   trả về rỗng          (đã là nhóm hẹp nhất có thể)", "    s[i + 2] − s[i] > k:   return empty          (this is already the tightest group)"],
    ["    thêm nhóm này vào kết quả", "    add this group to the result"],
    ["trả về kết quả", "return the result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => a - b), sm = n <= 12 && S[n - 1] < 1000, answer = [], T = []; let bad = -1; for (let i = 0; i < n && bad < 0; i += 3) { const d = S[i + 2] - S[i], ok = d <= k; if (ok) answer.push(S.slice(i, i + 3)); else bad = i; if (T.length < 6) T.push({ i, d, ok }); } if (bad >= 0) answer.length = 0; const q = n / 3;
    push(0, [`Chia thành nhóm 3, chênh không quá ${num(k)}`, `Groups of 3 with a spread of at most ${numE(k)}`], ["Trong mỗi nhóm, số lớn nhất trừ số nhỏ nhất <b>không vượt k</b>. Trả về một cách chia bất kỳ.", "In each group the largest minus the smallest must <b>not exceed k</b>. Return any split."], {});
    push(0, bad < 0 ? [`Chia được ${num(q)} nhóm`, `It splits into ${numE(q)} group${es(q)}`] : ["Không chia được", "It cannot be divided"], bad < 0 ? ["Mỗi màu là một nhóm.", "Each color is one group."] : ["Đáp án là danh sách <b>rỗng</b>.", "The answer is an <b>empty</b> list."], { sr: true, u: bad < 0 ? n : bad, bd: bad });
    push(1, ["Thử mọi cách chia nhóm?", "Try every way to group?"], ["Số cách tăng theo <b>giai thừa</b>.", "The number of ways grows like a <b>factorial</b>."], {});
    push(2, ["Số nhỏ nhất cần hai bạn", "The smallest needs two partners"], ["Hai số <b>kế tiếp</b> sau khi xếp là gần nó nhất. Chọn ai khác chỉ làm nhóm rộng hơn.", "After sorting, the <b>next two</b> are closest to it. Anyone else makes the group wider."], { sr: true, u: 0, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Nhóm ${S.slice(t.i, t.i + 3).join(", ")}: chênh ${t.d}`, `Group ${S.slice(t.i, t.i + 3).join(", ")}: spread ${t.d}`], t.ok ? [`${t.d} ≤ ${k}: <b>nhận</b>.`, `${t.d} ≤ ${k}: <b>keep it</b>.`] : [`${t.d} > ${k}: nhóm hẹp nhất cũng quá rộng, <b>không cách nào chia được</b>.`, `${t.d} > ${k}: even the tightest group is too wide, <b>no split works</b>.`], { sr: true, i: t.i, u: t.ok ? t.i + 3 : t.i, d: t.d, ok: t.ok, bd: t.ok ? -1 : t.i, lines: t.ok ? [1, 3] : [1, 2] })); else push(2, ["Cắt ba số một", "Cut three at a time"], [`Có ${num(q)} nhóm cần kiểm tra.`, `There are ${numE(q)} groups to check.`], { lines: [1, 2, 3] });
    end(bad < 0 ? [`Chia được <b>${num(q)}</b> nhóm.`, `It splits into <b>${numE(q)}</b> group${es(q)}.`] : ["Không chia được: danh sách <b>rỗng</b>.", "No split: an <b>empty</b> list."], ["Sắp xếp là tốn nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Muốn các nhóm <b>hẹp</b>? Sắp xếp rồi cắt liền nhau.", "Want <b>tight</b> groups? Sort and cut neighbors together."], { sr: true, u: bad < 0 ? n : bad, bd: bad, lines: [bad < 0 ? 4 : 2] });
    return { answer, steps, A, S, k, sm, n, out: num(q), outE: numE(q), bad };
  },

  draw(st, g, { A, S, k, sm, n, out, outE, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy quá dài để vẽ)", "(array too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], L = st.sr ? S : A, C = bars("a", L, 110, (_, i) => { if (!st.sr) return ""; const q = Math.floor(i / 3), me = st.i != null && q === st.i / 3; if (st.bd >= 0 && q === st.bd / 3) return "red!"; return i < st.u ? co[q % 4] + (me ? "!" : "") : ""; }, { max: 44 }); if (st.i != null) { const a = C.X(st.i) - C.c / 2 + 4, b = C.X(st.i + 2) + C.c / 2 - 4; g.line("br", a, y + 2, b, y + 2, { c: st.ok ? "g2" : "red", w: 3 }); g.text("bt", (a + b) / 2, y + 16, st.d, { size: 14, bold: true, c: st.ok ? "g2" : "red" }); y += 30; } }
    chips("z", [`k = ${k}`], () => "soft", { size: 13 });
    if (st.done) ans(bad < 0 ? [`${out} nhóm`, `${outE} groups`] : ["rỗng", "empty"]);
    g.text("floor", 0, y, "");
  },
};
