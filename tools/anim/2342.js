const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2342, Max Sum of a Pair With Equal Sum of Digits. Numbers can only pair up inside a group with the same digit sum. For every digit sum keep just the largest number seen, it is always the best partner for the next one. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[18, 52, 36, 80, 43, 27]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[18, 43, 36, 13, 7]] },
    ex1: { name: ["Không cặp nào", "No pair at all"], input: [[10, 12, 19, 14]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => (r(0, 1) ? r(1, 99) : [18, 27, 36, 45, 7, 16, 25, 34, 43, 61][r(0, 9)]))];
  },
  code: [
    ["lớn = bảng rỗng,     đáp án = −1          (lớn[s] = số lớn nhất có tổng chữ số s)", "best = empty table,     answer = −1          (best[s] = largest number with digit sum s)"],
    ["với mỗi số x:", "for each number x:"],
    ["    s = tổng các chữ số của x", "    s = digit sum of x"],
    ["    đã có lớn[s]:     đáp án = max(đáp án,   lớn[s] + x)", "    best[s] exists:     answer = max(answer,   best[s] + x)"],
    ["    lớn[s] = max(lớn[s],   x)", "    best[s] = max(best[s],   x)"],
    ["trả về đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ds = (x) => [...String(x)].reduce((a, c) => a + +c, 0), B = new Map(), T = [], sm = n <= 9; let answer = -1, bp = null; A.forEach((x, i) => { const s = ds(x), o = B.get(s); let bt = false; if (o != null && o + x > answer) { answer = o + x; bp = [o, x, s]; bt = true; } B.set(s, Math.max(o ?? 0, x)); if (sm) T.push({ i, x, s, o: o ?? null, bt, an: answer, B: [...B].map(([k, v]) => [k, num(v), numE(v)]) }); }); const so = [...A].sort((a, b) => b - a), top = so.length > 1 && ds(so[0]) !== ds(so[1]), an = (v) => (v < 0 ? "−1" : num(v)), anE = (v) => (v < 0 ? "−1" : numE(v));
    push(0, ["Ghép hai số cùng tổng chữ số", "Pair numbers with equal digit sums"], ["Ví dụ 18 và 36 đều có tổng chữ số <b>9</b>. Tìm cặp có tổng hai số lớn nhất.", "For example 18 and 36 both have digit sum <b>9</b>. Find the pair with the largest total."], {});
    push(0, bp ? [`Lớn nhất: ${num(bp[0])} + ${num(bp[1])} = ${num(answer)}`, `Largest: ${numE(bp[0])} + ${numE(bp[1])} = ${numE(answer)}`] : ["Không có cặp nào: −1", "No pair at all: −1"], bp ? [`Cả hai có tổng chữ số <b>${bp[2]}</b>.`, `Both have digit sum <b>${bp[2]}</b>.`] : ["Mọi số có tổng chữ số khác nhau.", "All digit sums differ."], { sums: true, all: true });
    push(1, ["Lấy hai số lớn nhất?", "Take the two largest numbers?"], top ? [`${num(so[0])} và ${num(so[1])} có tổng chữ số ${ds(so[0])} và ${ds(so[1])}: <b>không ghép được</b>.`, `${numE(so[0])} and ${numE(so[1])} have digit sums ${ds(so[0])} and ${ds(so[1])}: <b>they cannot pair</b>.`] : ["Chỉ đúng khi hai số đó <b>cùng tổng chữ số</b>.", "Only right when their <b>digit sums agree</b>."], { sums: true, wr: so.slice(0, 2) });
    push(2, ["Chia theo tổng chữ số", "Group by digit sum"], ["Với số mới, bạn ghép tốt nhất là số <b>lớn nhất đã gặp</b> có cùng tổng chữ số. Chỉ cần nhớ một số cho mỗi nhóm.", "The best partner for a new number is the <b>largest seen</b> with the same digit sum. One number per group is enough."], { B: [], an: ["−1", "−1"], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`${num(t.x)}: tổng chữ số ${t.s}`, `${numE(t.x)}: digit sum ${t.s}`], t.o == null ? [`Nhóm ${t.s} chưa có ai: ghi ${num(t.x)} vào.`, `Group ${t.s} is empty: write ${numE(t.x)}.`] : [`Ghép với ${num(t.o)}: <b>${num(t.o + t.x)}</b>${t.bt ? ", kỷ lục mới" : ", không hơn"}.${t.x > t.o ? ` Nhóm này giờ nhớ ${num(t.x)}.` : ""}`, `Pair with ${numE(t.o)}: <b>${numE(t.o + t.x)}</b>${t.bt ? ", a new record" : ", not better"}.${t.x > t.o ? ` The group now keeps ${numE(t.x)}.` : ""}`], { i: t.i, k: t.i + 1, sv: t.s, B: t.B, an: [an(t.an), anE(t.an)], bt: t.bt, lines: t.o == null ? [1, 2, 4] : [1, 2, 3, 4] })); else push(2, ["Đi một lượt qua các số", "One pass over the numbers"], ["Tra trước, lưu sau.", "Look up first, store after."], { lines: [1, 2, 3, 4] });
    end(bp ? [`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`] : ["Không có cặp nào: <b>−1</b>.", "There is no pair: <b>−1</b>."], ["Mỗi số tính tổng chữ số một lần: <b>O(n)</b>.", "One digit sum per number: <b>O(n)</b>."], ["Ghép cặp theo điều kiện bằng nhau? <b>Tra bảng theo khoá</b>.", "Pairing by something equal? <b>Look up by key</b>."], { sums: true, all: true, k: n, lines: [5] });
    return { answer, steps, A: sm ? A : [], N: sm ? A.map((x) => [num(x), numE(x)]) : [], SS: sm ? A.map(ds) : [], sm, bp, out: an(answer), outE: anE(answer) };
  },

  draw(st, g, { A, N, SS, sm, bp, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const n = A.length, kd = ["g0", "g1", "g3", "g4"], ks = [...new Set(SS)], co = (s) => kd[ks.indexOf(s) % 4], ln = Math.max(...N.map((p) => p[1].length)), per = ln > 7 ? 3 : ln > 4 ? 5 : n, sw = 66, cw = Math.min(ln > 7 ? 110 : ln > 4 ? 72 : 46, (W - sw - 6) / Math.min(per, n)), x0 = W / 2 - (sw + cw * Math.min(per, n)) / 2 + sw, X = (i) => x0 + ((i % per) + 0.5) * cw, rows = Math.ceil(n / per), y0 = y + 18, hh = 66, big = st.wr ? [...st.wr] : []; let u = [...big]; for (let q = 0; q < rows; q++) { g.text("l" + q, x0 - sw / 2, y0 + q * hh, ["số", "number"], { size: 12.5, c: "soft" }); g.text("m" + q, x0 - sw / 2, y0 + q * hh + 29, ["tổng", "digits"], { size: 12.5, c: "soft" }); } A.forEach((x, i) => { const cy = y0 + Math.floor(i / per) * hh, sh = st.sums || i < (st.k || 0), wr = u.includes(x); if (wr) u.splice(u.indexOf(x), 1); const win = st.all && bp && SS[i] === bp[2] && (x === bp[0] || x === bp[1]); g.box("a" + i, X(i), cy, cw - 4, 30, { t: N[i], size: ln > 4 ? 12.5 : 16, bold: true, r: 6, c: wr ? "red" : win ? "g2" : sh ? co(SS[i]) : "", fill: sh ? "tint" : "pane", on: st.i === i || wr || win }); g.text("s" + i, X(i), cy + 29, sh ? String(SS[i]) : "·", { size: 15, bold: true, c: sh ? co(SS[i]) : "soft" }); }); y = y0 + (rows - 1) * hh + 46; if (st.B) { note("h", ["lớn nhất của mỗi tổng chữ số", "largest for each digit sum"], { size: 13, c: "soft" }); if (st.B.length) chips("b", st.B.map(([k, v, e]) => [`${k}: ${v}`, `${k}: ${e}`]), (_, z) => co(st.B[z][0]) + (st.sv === st.B[z][0] ? "!" : ""), { size: 13.5, h: 27 }); else chips("b", [["trống", "empty"]], () => "-", { size: 13.5, h: 27 }); chips("t", [[`kỷ lục: ${st.an[0]}`, `record: ${st.an[1]}`]], () => "g2" + (st.bt ? "!" : ""), { size: 13.5, h: 27 }); } }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
