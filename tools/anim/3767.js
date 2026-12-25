const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3767, Maximize Points After Choosing K Tasks. Give every task technique 2 first, then look at what each switch to technique 1 gains. Sort the gains: the first k switches are forced, the rest only while they are positive. Viewers play, pause, step or scrub, switch language, change speed and try random points.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 9, 4, 2, 6], [5, 8, 3, 6, 9, 5], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 10], [10, 3, 8], 2] },
    ex1: { name: ["Không ép buộc gì", "Nothing is forced"], input: [[1, 7], [9, 2], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 7); return [arr(n, () => r(1, 10)), arr(n, () => r(1, 10)), r(0, n)];
  },
  code: [
    ["lợi[i] = technique1[i] − technique2[i]", "gain[i] = technique1[i] − technique2[i]"],
    ["sắp lợi giảm dần", "sort gain in decreasing order"],
    ["tổng = tổng của technique2", "total = sum of technique2"],
    ["với i = 0, 1, 2, …:", "for i = 0, 1, 2, …:"],
    ["    nếu i < k  hoặc  lợi[i] > 0:   tổng += lợi[i]", "    if i < k  or  gain[i] > 0:   total += gain[i]"],
    ["return tổng", "return total"],
  ],

  record([A, B, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = A.map((a, i) => a - B[i]), O = G.map((_, i) => i).sort((a, b) => G[b] - G[a] || a - b), base = B.reduce((a, b) => a + b, 0); let t = base; const L = []; O.forEach((i, p) => { const f = p < k, tk = f || G[i] > 0; if (tk) t += G[i]; L.push({ i, p, f, tk, t }); }); const answer = t, on = L.filter((l) => l.tk).map((l) => l.i), mx = A.reduce((s, a, i) => s + Math.max(a, B[i]), 0), pos = G.filter((g) => g >= 0).length, sg = (g, f) => (g > 0 ? "+" : "") + f(g), op = (g, f) => (g < 0 ? "− " + f(-g) : "+ " + f(g));
    push(0, ["Mỗi việc chọn một kỹ thuật", "One technique for each task"], [`Mỗi kỹ thuật cho điểm khác nhau. Phải có <b>ít nhất ${k}</b> việc dùng kỹ thuật 1.`, `Each technique gives its own points. <b>At least ${k}</b> task${es(k)} must use technique 1.`], { ord: null });
    push(0, [`Điểm lớn nhất: ${num(answer)}`, `The best total: ${numE(answer)}`], [`Có ${on.length} việc dùng kỹ thuật 1, còn lại dùng kỹ thuật 2.`, `${on.length} task${es(on.length)} use${on.length === 1 ? "s" : ""} technique 1, the others technique 2.`], { on });
    push(1, ["Lấy điểm cao hơn ở mỗi việc?", "Take the better points everywhere?"], pos < k ? [`Được ${num(mx)}, nhưng chỉ có ${pos} việc dùng kỹ thuật 1, <b>thiếu so với ${k}</b>.`, `That gives ${numE(mx)}, but only ${pos} task${es(pos)} use${pos === 1 ? "s" : ""} technique 1, <b>fewer than ${k}</b>.`] : ["Ở đây đủ số lượng nên đúng, nhưng nếu <b>chưa đủ k</b> thì phải đổi thêm.", "Fine here, but with <b>fewer than k</b> we would have to switch more."], { on: G.map((g, i) => [g, i]).filter((q) => q[0] >= 0).map((q) => q[1]) });
    push(1, ["Ép việc nào dùng kỹ thuật 1?", "Which tasks to force?"], ["Không phải việc có điểm kỹ thuật 1 cao nhất, mà việc <b>mất ít nhất khi đổi</b>.", "Not those with the highest technique 1 points, but those <b>losing least by switching</b>."], {});
    push(2, [`Ban đầu tất cả dùng kỹ thuật 2: ${num(base)}`, `Start with technique 2 everywhere: ${numE(base)}`], ["Rồi xem đổi từng việc sang kỹ thuật 1 thì <b>lợi bao nhiêu</b>.", "Then see what <b>each switch</b> to technique 1 gains."], { on: [], tot: num(base), lines: [2] });
    push(2, ["Lợi khi đổi", "Gain of a switch"], [`Điểm 1 trừ điểm 2, ví dụ việc 0: ${A[0]} − ${B[0]} = <b>${sg(G[0], (v) => num(v))}</b>.`, `Points 1 minus points 2, e.g. task 0: ${A[0]} − ${B[0]} = <b>${sg(G[0], (v) => numE(v))}</b>.`], { on: [], g: true, tot: num(base), lines: [0] });
    push(2, ["Sắp theo lợi giảm dần", "Sort by gain, best first"], [`${k ? `<b>${k} việc đầu</b> bắt buộc phải đổi` : "Không việc nào bị bắt buộc"}. Sau đó chỉ đổi khi còn lợi.`, `${k ? `The <b>first ${k}</b> must switch` : "None is forced"}. After that, switch only while it pays.`], { on: [], g: true, so: true, tot: num(base), lines: [1] });
    let stop = false; L.slice(0, 10).forEach((l, p) => { if (stop) return; const g = G[l.i], on2 = L.slice(0, p + 1).filter((q) => q.tk).map((q) => q.i); if (l.tk) push(2, [`Đổi việc ${l.i}: ${sg(g, (v) => num(v))}`, `Switch task ${l.i}: ${sg(g, (v) => numE(v))}`], [`${l.f ? (g > 0 ? "Bắt buộc, mà cũng có lợi" : g < 0 ? "Lỗ, nhưng <b>bắt buộc</b> cho đủ k" : "Bắt buộc, không lời không lỗ") : "Đã đủ k, nhưng <b>vẫn còn lợi</b>"}. Tổng: ${num(l.t - g)} ${op(g, (v) => num(v))} = <b>${num(l.t)}</b>.`, `${l.f ? (g > 0 ? "Forced, and it pays too" : g < 0 ? "A loss, but <b>forced</b> to reach k" : "Forced, with no gain or loss") : "k is reached, yet <b>it still pays</b>"}. Total: ${numE(l.t - g)} ${op(g, (v) => numE(v))} = <b>${numE(l.t)}</b>.`], { on: on2, at: l.i, g: true, so: true, tot: num(l.t), lines: [3, 4] }); else { stop = true; push(2, [`Việc ${l.i}: ${sg(g, (v) => num(v))}, dừng`, `Task ${l.i}: ${sg(g, (v) => numE(v))}, stop`], ["Đã đủ k và <b>hết lợi</b>: các việc còn lại giữ kỹ thuật 2.", "k is reached and <b>nothing more to gain</b>: the rest keep technique 2."], { on: on2, at: l.i, g: true, so: true, tot: num(l.t), lines: [3] }); } });
    end([`Tổng điểm lớn nhất là <b>${num(answer)}</b>.`, `The best total is <b>${numE(answer)}</b>.`], ["Chỉ cần sắp xếp: <b>O(n log n)</b>.", "Just a sort: <b>O(n log n)</b>."], ["Hai lựa chọn cho mỗi việc? Chọn sẵn một, rồi <b>tham lam theo chênh lệch</b>.", "Two options per item? Fix one, then be <b>greedy on the difference</b>."], { on, g: true, so: true, lines: [5] });
    return { answer, steps, A, B, k, G, O, n };
  },

  draw(st, g, { A, B, k, G, O, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => (v > 0 ? "+" : "") + String(v).replace("-", "−"), D = st.so ? O : A.map((_, i) => i), on = st.on ? new Set(st.on) : null; chips("k", [[`cần ít nhất k = ${k}`, `at least k = ${k}`]], () => "g3", { size: 14 });
    const rows = [D.map((i) => A[i]), D.map((i) => B[i])]; if (st.g) rows.push(D.map((i) => M(G[i])));
    const t = table("t", rows, (v, r, j) => { const i = D[j], a = i === st.at ? "!" : ""; if (r === 2) return (G[i] > 0 ? "g2" : G[i] < 0 ? "red" : "") + a; if (!on) return ""; return on.has(i) === (r === 0) ? (r ? "g0" : "g1") + a : "-"; }, { top: D.map((i) => i), side: [["kỹ thuật 1", "technique 1"], ["kỹ thuật 2", "technique 2"], ["lợi khi đổi", "gain"]].slice(0, rows.length), sw: 78, max: 46, h: 36 });
    if (st.so && k) { const a = t.X(0) - t.c / 2 + 3, b = t.X(k - 1) + t.c / 2 - 3; g.line("kl", a, y + 2, b, y + 2, { c: "g3", w: 3 }); g.text("kt", (a + b) / 2, y + 16, k === 1 && t.c < 40 ? "k" : ["bắt buộc", "forced"], { size: 13, c: "g3", bold: true }); y += 30; }
    if (st.tot != null && !st.done) chips("s", [[`tổng = ${st.tot}`, `total = ${st.tot}`]], () => "g2"); if (st.done) ans([`tổng ${answer}`, `total ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
