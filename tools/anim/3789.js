const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3789, Minimum Cost to Acquire Required Items. Fix how many combined items you buy and the rest is forced. The cost is a line that bends only where one need is met, so just three counts need checking: zero, the smaller need, the larger need. Viewers play, pause, step or scrub, switch language, change speed and try random prices and needs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 5, 6, 7, 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, 1, 3, 2] },
    ex1: { name: ["Món đôi quá đắt", "The combined item is too dear"], input: [5, 4, 15, 2, 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9), r(1, 9), r(1, 14), r(0, 8), r(0, 8)];
  },
  code: [
    ["giá(k) = k · costBoth + max(0, need1 − k) · cost1 + max(0, need2 − k) · cost2", "cost(k) = k · costBoth + max(0, need1 − k) · cost1 + max(0, need2 − k) · cost2"],
    ["return min( giá(0),   giá(min(need1, need2)),   giá(max(need1, need2)) )", "return min( cost(0),   cost(min(need1, need2)),   cost(max(need1, need2)) )"],
  ],

  record([a, b, c, p, q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (k) => k * c + Math.max(0, p - k) * a + Math.max(0, q - k) * b, lo = Math.min(p, q), hi = Math.max(p, q), K = [...new Set([0, lo, hi])], answer = Math.min(...K.map(f)), kb = K.find((k) => f(k) === answer), all = hi <= 12 ? [...Array(hi + 1).keys()] : K, F = all.map(f);
    const ex = (k, N) => { const u = Math.max(0, p - k), v = Math.max(0, q - k), t = []; if (k) t.push(`${N(k)} · ${N(c)}`); if (u) t.push(`${N(u)} · ${N(a)}`); if (v) t.push(`${N(v)} · ${N(b)}`); return t.length ? t.join(" + ") + ` = <b>${N(f(k))}</b>` : "<b>0</b>"; }, V = (n) => num(n), Z = (n) => numE(n);
    push(0, ["Hai yêu cầu, ba loại món", "Two needs, three kinds of items"], [`Cần ${V(p)} đơn vị yêu cầu 1 và ${V(q)} đơn vị yêu cầu 2. Món lẻ giá ${V(a)} và ${V(b)}; <b>món đôi</b> tính cho cả hai, giá ${V(c)}.`, `We need ${Z(p)} of need 1 and ${Z(q)} of need 2. Single items cost ${Z(a)} and ${Z(b)}; the <b>combined item</b> counts for both and costs ${Z(c)}.`], { k: null });
    push(0, [`Rẻ nhất: ${V(answer)}`, `The cheapest: ${Z(answer)}`], [ex(kb, V), ex(kb, Z)], { k: kb, seen: K.length });
    push(1, ["Món đôi rẻ hơn hai món lẻ thì mua hết món đôi?", "Combined beats two singles, so buy only combined?"], ["Chưa đủ. Khi <b>một yêu cầu đã xong</b>, món đôi phải đọ với chỉ một món lẻ.", "Not quite. Once <b>one need is met</b>, it competes with a single item alone."], { k: lo });
    push(1, ["Thử mọi số lượng món đôi?", "Try every number of combined items?"], ["Yêu cầu tới <b>1 tỉ</b>, quá nhiều để thử từng cái.", "Needs go up to <b>1 billion</b>, too many to test one by one."], { k: null });
    push(2, ["Chọn trước k món đôi", "Fix k combined items first"], ["Phần còn thiếu <b>buộc phải mua lẻ</b>. Vậy giá chỉ phụ thuộc vào k.", "What is still missing <b>must be bought as singles</b>. So the cost depends on k alone."], { k: lo, lines: [0] });
    if (lo) push(2, [`k từ 0 đến ${V(lo)}: cả hai còn thiếu`, `k from 0 to ${Z(lo)}: both still missing`], [`Mỗi món đôi thay hai món lẻ: giá đổi ${V(c)} − ${V(a)} − ${V(b)} = <b>${c - a - b > 0 ? "+" : ""}${V(c - a - b)}</b>.`.replace("-", "−"), `Each combined item replaces two singles: the cost changes by ${Z(c)} − ${Z(a)} − ${Z(b)} = <b>${c - a - b > 0 ? "+" : ""}${Z(c - a - b)}</b>.`.replace("-", "−")], { k: Math.min(1, lo), seg: [0, lo], lines: [0] });
    if (hi > lo) { const o = p > q ? a : b; push(2, [`k từ ${V(lo)} đến ${V(hi)}: một yêu cầu còn thiếu`, `k from ${Z(lo)} to ${Z(hi)}: one still missing`], [`Mỗi món đôi chỉ thay một món lẻ: giá đổi ${V(c)} − ${V(o)} = <b>${c - o > 0 ? "+" : ""}${V(c - o)}</b>.`.replace("-", "−"), `Each combined item replaces one single: the cost changes by ${Z(c)} − ${Z(o)} = <b>${c - o > 0 ? "+" : ""}${Z(c - o)}</b>.`.replace("-", "−")], { k: Math.min(lo + 1, hi), seg: [lo, hi], lines: [0] }); }
    push(2, ["Trên mỗi khúc, giá đi đều một chiều", "On each stretch the cost moves one way"], ["Nên chỗ rẻ nhất luôn ở <b>đầu khúc hoặc cuối khúc</b>.", "So the cheapest point is always at <b>an end of a stretch</b>."], { k: null, cand: true, lines: [1] });
    K.forEach((k, i) => push(2, [`Thử k = ${V(k)}`, `Try k = ${Z(k)}`], [ex(k, V), ex(k, Z)], { k, seen: i + 1, cand: true, lines: [0, 1] }));
    end([`Rẻ nhất là <b>${V(answer)}</b>, với ${V(kb)} món đôi.`, `The cheapest is <b>${Z(answer)}</b>, with ${Z(kb)} combined item${es(kb)}.`], ["Ba phép tính: <b>O(1)</b>.", "Three evaluations: <b>O(1)</b>."], ["Hàm gồm các khúc thẳng? Chỉ xét <b>các điểm gãy và hai đầu</b>.", "A cost made of straight pieces? Check only <b>the bends and the ends</b>."], { k: kb, seen: K.length, cand: true, lines: [1] });
    return { answer, steps, a, b, c, p, q, K, all, F, kb, fs: F.map(String) };
  },

  draw(st, g, { a, b, c, p, q, K, all, F, kb, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("p", [["lẻ 1: " + a, "single 1: " + a], ["lẻ 2: " + b, "single 2: " + b], ["đôi: " + c, "combined: " + c]], (v, i) => ["g1", "g3", "g2"][i], { size: 14 });
    const m = Math.max(p, q, 1), cc = Math.min(32, (W - 82) / Math.max(m, 1)), x0 = 72 + (W - 82 - cc * m) / 2, k = st.k;
    [[p, "g1", ["yêu cầu 1", "need 1"]], [q, "g3", ["yêu cầu 2", "need 2"]]].forEach(([n, col, t], r) => { const yy = y + 16 + r * 34; g.text("nl" + r, x0 - 38, yy, t, { size: 13 }); for (let i = 0; i < m; i++) { const cov = k != null && i < k; if (i >= n && !cov) continue; g.box(`n${r}_${i}`, x0 + (i + 0.5) * cc, yy, cc - 4, 26, { r: 5, ...look(cov ? (i < n ? "g2" : "g2~") : k == null ? "" : col) }); } });
    y += 72; note("fn", ["giá theo số món đôi k", "cost by number of combined items k"], { size: 13 }); y += 14;
    const s = st.seen || 0, sg = st.seg; bars("f", F, 96, (v, i) => { const kk = all[i], ci = K.indexOf(kk); if (st.done) return kk === kb ? "g2#" : ci >= 0 ? "g0" : "-"; if (sg) return kk >= sg[0] && kk <= sg[1] ? (kk === k ? "g1!" : "g1") : "-"; if (st.cand) return ci < 0 ? "-" : ci < s ? (kk === k ? "g0!" : "g0") : "~"; return kk === k ? "g0!" : ""; }, { idx: all, max: 34 });
    if (st.done) ans([`giá ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
