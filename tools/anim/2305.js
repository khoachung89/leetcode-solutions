const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2305, Fair Distribution of Cookies. Hand out the big bags first and try each child in turn. Drop a branch as soon as one child reaches the record, and never try two children who are both still empty, because they are the same. Viewers play, pause, step or scrub, switch language, change speed and try random a few bags for two or three children.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 3, 4, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 15, 10, 20, 8], 2] },
    ex1: { name: ["Mỗi em một túi", "One bag each"], input: [[5, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6); return [arr(n, () => r(1, 9)), r(2, Math.min(3, n))];
  },
  code: [
    ["xếp các túi từ lớn tới nhỏ,     kỷ lục = tổng tất cả", "sort the bags from big to small,     record = sum of all"],
    ["chia(i):     hết túi thì kỷ lục = em nhiều bánh nhất", "give(i):     no bag left, then record = largest load"],
    ["    với mỗi em j:", "    for each child j:"],
    ["        bánh[j] + túi[i] < kỷ lục:   đưa túi cho em j,   chia(i + 1),   lấy lại", "        load[j] + bag[i] < record:   give it to j,   give(i + 1),   take it back"],
    ["        em j đang tay không:   dừng, không thử em sau          (các em tay không như nhau)", "        child j has nothing:   stop here          (empty children are all alike)"],
    ["trả về kỷ lục", "return record"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = [...A].sort((a, b) => b - a), sum = S.reduce((a, b) => a + b, 0), ld = Array(k).fill(0), own = Array(n).fill(-1); let best = sum, bo = null; const ev = [], put = (x) => ev.push({ own: [...own], ld: [...ld], best, ...x }); const go = (i) => { if (i === n) { const o = best; best = Math.max(...ld); bo = [...own]; if (ev.length < 3000) put({ t: "rec", o }); return; } for (let j = 0; j < k; j++) { if (ld[j] + S[i] < best) { ld[j] += S[i]; own[i] = j; if (ev.length < 3000) put({ t: "put", i, j }); go(i + 1); own[i] = -1; ld[j] -= S[i]; } else if (ev.length < 3000) put({ t: "cut", i, j }); if (ld[j] === 0) break; } }; go(0); const answer = best; const gd = Array(k).fill(0); S.forEach((v) => { gd[gd.indexOf(Math.min(...gd))] += v; }); const gr = Math.max(...gd); if (!bo) { bo = Array(n).fill(0); } const bl = Array(k).fill(0); bo.forEach((j, i) => { bl[j] += S[i]; });
    let show = ev; if (ev.length > 17) { const f = ev.slice(0, 11), rs = ev.slice(11).filter((e) => e.t === "rec").slice(-3), ct = ev.slice(11).filter((e) => e.t === "cut").slice(-1); show = [...f, ...rs, ...ct].sort((a, b) => ev.indexOf(a) - ev.indexOf(b)); }
    push(0, ["Chia bánh cho công bằng", "Share the cookies fairly"], [`Mỗi túi phải đưa <b>nguyên cả túi</b> cho một em. Làm sao để em nhiều bánh nhất có <b>ít nhất</b> có thể?`, `Every bag goes <b>whole</b> to one child. Make the largest load <b>as small</b> as possible.`], { own: Array(n).fill(-1), ld: Array(k).fill(0) });
    push(0, [`Em nhiều nhất chỉ có ${num(answer)}`, `The largest load is only ${numE(answer)}`], [`Có ${num(n)} túi, ${num(sum)} cái bánh và ${num(k)} em.`, `${numE(n)} bags, ${numE(sum)} cookies and ${numE(k)} children.`], { own: bo, ld: bl, fin: true });
    push(1, ["Luôn đưa cho em đang ít nhất?", "Always give to the child with least?"], gr > answer ? [`Đưa túi lớn trước, cách này ra <b>${num(gr)}</b>. Chia khéo hơn thì chỉ ${num(answer)}.`, `Even with big bags first this gives <b>${numE(gr)}</b>. A better split gives ${numE(answer)}.`] : ["Lần này đúng, nhưng không phải lúc nào cũng vậy. Phải <b>thử các cách</b>.", "It works here, but not always. We must <b>try the splits</b>."], { own: Array(n).fill(-1), ld: Array(k).fill(0) });
    push(2, ["Thử, nhưng bỏ sớm nhánh vô ích", "Try, but drop useless branches early"], ["Chỉ có tối đa 8 túi nên thử được. Em nào <b>chạm kỷ lục</b> thì bỏ nhánh đó ngay.", "At most 8 bags, so trying is possible. Drop a branch once a child <b>reaches the record</b>."], { own: Array(n).fill(-1), ld: Array(k).fill(0), best: sum, lines: [0] });
    let pv = -1; show.forEach((e) => { const ix = ev.indexOf(e), sk = ix > pv + 1; pv = ix; push(2, e.t === "rec" ? [`Kỷ lục mới: ${num(e.best)}`, `New record: ${numE(e.best)}`] : e.t === "put" ? [`Túi ${num(S[e.i])} cho em ${e.j + 1}`, `Bag ${numE(S[e.i])} to child ${e.j + 1}`] : [`Túi ${num(S[e.i])} cho em ${e.j + 1}: bỏ`, `Bag ${numE(S[e.i])} to child ${e.j + 1}: drop`], e.t === "rec" ? [`${sk ? "Sau vài nhánh nữa: chia" : "Chia"} hết túi, em nhiều nhất có <b>${num(e.best)}</b>.`, `${sk ? "After more branches: all" : "All"} bags are out and the largest load is <b>${numE(e.best)}</b>.`] : e.t === "put" ? [`Em ${e.j + 1} có ${num(e.ld[e.j])}, còn dưới kỷ lục ${num(e.best)}.`, `Child ${e.j + 1} has ${numE(e.ld[e.j])}, still below ${numE(e.best)}.`] : [`${num(e.ld[e.j])} + ${num(S[e.i])} = ${num(e.ld[e.j] + S[e.i])}, <b>không dưới</b> kỷ lục ${num(e.best)}.`, `${numE(e.ld[e.j])} + ${numE(S[e.i])} = ${numE(e.ld[e.j] + S[e.i])}, <b>not below</b> ${numE(e.best)}.`], { own: e.own, ld: e.ld, best: e.best, t: e.t, i: e.i, j: e.j, lines: e.t === "rec" ? [1] : e.t === "put" ? [2, 3] : [3] }); });
    end([`Em nhiều nhất có <b>${num(answer)}</b> cái bánh.`, `The largest load is <b>${numE(answer)}</b> cookies.`], ["Tệ nhất là <b>O(kⁿ)</b>, nhưng cắt tỉa bỏ được rất nhiều.", "At worst <b>O(kⁿ)</b>, but pruning removes most of it."], ["Dữ liệu rất nhỏ? <b>Thử hết</b>, và cắt nhánh thật sớm.", "Tiny input? <b>Try everything</b> and prune early."], { own: bo, ld: bl, fin: true, lines: [5] });
    return { answer, steps, S: S.map((v) => [num(v), numE(v)]), k0: k, big: Math.max(...S) > 999, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, k0, big, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = S.length, cw = Math.min(big ? 62 : 38, (W - 10) / n), bx = Math.min(cw, (W - 120) / n), y1 = y + 18; S.forEach((v, i) => { const u = st.own[i] >= 0, cur = st.t && st.i === i; g.box("s" + i, W / 2 + (i - (n - 1) / 2) * cw, y1, cw - 4, 29, { t: v, size: big ? 11 : 15, bold: true, r: 6, c: cur ? (st.t === "cut" ? "red" : "g1") : u ? "soft" : "g0", fill: u && !cur ? "pane" : "tint", ink: u && !cur ? "soft" : undefined, on: cur }); }); y = y1 + 26; const h = 34, y0 = y + 16, xl = 8 + 26; for (let j = 0; j < k0; j++) { const cy = y0 + j * h, cut = st.t === "cut" && st.j === j, on = st.t === "put" && st.j === j, mx = (st.fin || st.t === "rec") && st.ld[j] === Math.max(...st.ld); g.text("c" + j, xl, cy, ["em " + (j + 1), "child " + (j + 1)], { size: 13, c: on || cut ? "ink" : "soft", bold: on || cut }); let q = 0; S.forEach((v, i) => { if (st.own[i] !== j) return; g.box("b" + i, xl + 32 + (q + 0.5) * bx, cy, bx - 3, 27, { t: v, size: big ? 11 : 14, bold: true, r: 5, c: st.fin ? "g2" : "g1", fill: "tint", on: st.t === "put" && st.i === i }); q++; }); if (cut) g.box("bx", xl + 32 + (q + 0.5) * bx, cy, bx - 3, 27, { t: S[st.i], size: big ? 11 : 14, bold: true, r: 5, c: "red", fill: "tint", dash: true, on: true }); g.line("ln" + j, xl + 28, cy + 16.5, W - 52, cy + 16.5, { c: "soft", w: 1 }); g.text("t" + j, W - 28, cy, "= " + String(st.ld[j]), { size: 14, bold: true, c: mx ? "g2" : "ink" }); } y = y0 + k0 * h - 10; if (st.best != null) chips("r", [[`kỷ lục: ${st.best}`, `record: ${st.best}`]], () => "g3" + (st.t === "rec" ? "!" : ""), { size: 13.5, h: 27 });
    if (st.done) ans([`${out} cái bánh`, `${outE} cookies`]);
    g.text("floor", 0, y, "");
  },
};
