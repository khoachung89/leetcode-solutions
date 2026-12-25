const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4127, Maximum Billboard Revenue. Signs on a line keep a minimum gap, and one of them may go digital for more money but twice the space. A best-from-the-left and a best-from-the-right table let us try every digital sign at once. Viewers play, pause, step or scrub, switch language, change speed and try random towns.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 6, 8, 11, 13], [4, 7, 5, 6, 3, 5], 3, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 9], [2, 3, 4], 4, 2] },
    ex1: { name: ["Không cần biển điện tử", "No digital sign needed"], input: [[1, 3, 5], [2, 3, 2], 2, 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let p = r(1, 3); const n = r(3, 7), P = arr(n, () => { const v = p; p += r(1, 4); return v; }); return [P, arr(n, () => r(1, 9)), r(2, 4), r(1, 3)];
  },
  code: [
    ["trái[i] = tốt nhất chỉ với các nơi 0…i", "left[i] = best using places 0…i only"],
    ["    = max(trái[i−1], tiền[i] + trái[nơi cách ≥ gap])", "    = max(left[i−1], money[i] + left[place ≥ gap away])"],
    ["phải[i] = tương tự, tính từ bên phải", "right[i] = the same, computed from the right"],
    ["đáp án = trái[cuối]                # không dùng biển điện tử", "answer = left[last]               # no digital sign"],
    ["với mỗi nơi d làm biển điện tử:", "for each place d as the digital sign:"],
    ["    đáp án = max(đáp án, boost·tiền[d] + trái[cách ≥ 2·gap] + phải[cách ≥ 2·gap])", "    answer = max(answer, boost·money[d] + left[≥ 2·gap away] + right[≥ 2·gap away])"],
    ["return đáp án", "return answer"],
  ],

  record([P, R, gap, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = P.length, L = [0], Q = Array(n + 1).fill(0), lp = [], rp = [], pre = (x) => { let k = 0; while (k < n && P[k] <= x) k++; return k; }, suf = (x) => { let k = 0; while (k < n && P[k] < x) k++; return k; };
    for (let i = 0; i < n; i++) { lp[i] = pre(P[i] - gap); L[i + 1] = Math.max(L[i], R[i] + L[lp[i]]); } for (let i = n - 1; i >= 0; i--) { rp[i] = suf(P[i] + gap); Q[i] = Math.max(Q[i + 1], R[i] + Q[rp[i]]); }
    const left = (k) => { const o = []; while (k > 0) if (L[k] === L[k - 1]) k--; else { o.unshift(k - 1); k = lp[k - 1]; } return o; }, right = (k) => { const o = []; while (k < n) if (Q[k] === Q[k + 1]) k++; else { o.push(k); k = rp[k]; } return o; };
    let answer = L[n], dg = -1; const tries = P.map((p, d) => { const a = pre(p - 2 * gap), b = suf(p + 2 * gap), v = B * R[d] + L[a] + Q[b]; if (v > answer) { answer = v; dg = d; } return { d, a, b, v, pick: [...left(a), d, ...right(b)], best: answer }; });
    const pick = dg < 0 ? left(n) : tries[dg].pick, top = R.indexOf(Math.max(...R)), sum = (w, d) => w.map((i) => (i === d ? `${B} × ${R[i]}` : R[i])).join(" + ");
    push(0, ["Đặt biển quảng cáo trên đường", "Signs along a road"], [`Mỗi nơi cho một số tiền. Hai biển phải cách nhau <b>ít nhất ${gap}</b>.`, `Each place pays some money. Two signs must stand <b>at least ${gap}</b> apart.`], {});
    push(0, ["Một biển được làm biển điện tử", "One sign may go digital"], [`Tiền của nó nhân <b>${B}</b>, nhưng mọi biển khác phải cách nó <b>ít nhất ${2 * gap}</b>.`, `Its money is multiplied by <b>${B}</b>, but every other sign must be <b>at least ${2 * gap}</b> away from it.`], {});
    push(0, ["Kiếm được nhiều nhất bao nhiêu?", "What is the most we can earn?"], [`Nhiều nhất là <b>${num(answer)}</b>: ${sum(pick, dg)}.`, `At most <b>${numE(answer)}</b>: ${sum(pick, dg)}.`], { pick, dg });
    push(1, ["Nơi nhiều tiền nhất làm biển điện tử?", "Make the richest place digital?"], tries[top].v < answer ? [`Chọn nơi trả ${num(R[top])} thì được nhiều nhất <b>${num(tries[top].v)}</b>, vì nó chiếm quá nhiều chỗ. Vẫn thua ${num(answer)}.`, `Picking the place that pays ${numE(R[top])} gives at most <b>${numE(tries[top].v)}</b>, as it blocks too much room. ${numE(answer)} is better.`] : ["Ở đây tình cờ đúng, nhưng biển đó có thể <b>chiếm mất quá nhiều chỗ</b> của các biển khác.", "It works here by luck, but that sign may <b>block too much room</b> for the others."], { pick: tries[top].pick, dg: top, bad: tries[top].v < answer });
    push(2, ["Biển điện tử chia đường làm hai", "The digital sign splits the road"], [`Hai phía của nó cách nhau ít nhất ${4 * gap}, nên <b>không còn vướng nhau</b>. Mỗi phía là một bài toán nhỏ riêng.`, `Its two sides are at least ${4 * gap} apart, so they <b>no longer affect each other</b>. Each side is a small problem of its own.`], { pick: tries[n >> 1].pick, dg: n >> 1 });
    P.forEach((p, i) => push(2, [`Từ trái: nơi ${p}`, `From the left: place ${p}`], [`Bỏ qua: ${L[i]}. Đặt biển: ${R[i]} + ${L[lp[i]]} = ${R[i] + L[lp[i]]}. Giữ <b>${L[i + 1]}</b>.`, `Skip it: ${L[i]}. Use it: ${R[i]} + ${L[lp[i]]} = ${R[i] + L[lp[i]]}. Keep <b>${L[i + 1]}</b>.`], { l: i + 1, from: lp[i] - 1, cur: i, lines: [0, 1] }));
    push(2, ["Từ phải cũng vậy", "The same from the right"], ["Bảng thứ hai đi ngược lại: tốt nhất chỉ với các nơi <b>từ i về bên phải</b>.", "The second table runs backwards: the best using only places <b>from i to the right</b>."], { l: n, q: true, lines: [2] });
    push(2, ["Không dùng biển điện tử", "Without a digital sign"], [`Ô cuối của bảng trái: <b>${L[n]}</b>.`, `The last cell of the left table: <b>${L[n]}</b>.`], { l: n, q: true, best: L[n], pick: left(n), dg: -1, lines: [3] });
    tries.forEach((t) => push(2, [`Biển điện tử ở ${P[t.d]}: ${num(t.v)}`, `Digital sign at ${P[t.d]}: ${numE(t.v)}`], [`${B} × ${R[t.d]} + trái ${L[t.a]} + phải ${Q[t.b]} = <b>${num(t.v)}</b>. Tốt nhất tới giờ: ${num(t.best)}.`, `${B} × ${R[t.d]} + left ${L[t.a]} + right ${Q[t.b]} = <b>${numE(t.v)}</b>. Best so far: ${numE(t.best)}.`], { l: n, q: true, dg: t.d, pick: t.pick, la: t.a - 1, rb: t.b, best: t.best, lines: [4, 5] }));
    end([`<b>${num(answer)}</b> = ${sum(pick, dg)}.`, `<b>${numE(answer)}</b> = ${sum(pick, dg)}.`], ["Mỗi nơi vài lần tìm kiếm nhị phân: <b>O(n log n)</b>.", "A few binary searches per place: <b>O(n log n)</b>."], ["Khi một lựa chọn <b>cắt bài toán làm hai</b> phần độc lập, hãy tính sẵn bảng từ trái và từ phải rồi ghép lại.", "When one choice <b>cuts the problem into two</b> independent parts, prepare a table from the left and one from the right, then join them."], { pick, dg, l: n, q: true, lines: [6] });
    return { answer, steps, P, R, L, Q, gap, n };
  },

  draw(st, g, { P, R, L, Q, gap, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const a = P[0], b = Math.max(P[n - 1], a + 1), X = (p) => (n === 1 ? W / 2 : 24 + (p - a) / (b - a) * (W - 48)), base = 66, on = (i) => st.pick && st.pick.includes(i);
    g.line("road", 6, base, W - 6, base, { c: "line", w: 4 });
    if (st.dg >= 0) { const z = 2 * gap / (b - a) * (W - 48), l = Math.max(4, X(P[st.dg]) - z), r = Math.min(W - 4, X(P[st.dg]) + z); g.box("zone", (l + r) / 2, base, r - l, 14, { layer: 0, r: 4, c: "g3", fill: "tint" }); }
    P.forEach((p, i) => { const d = i === st.dg && on(i), s = Math.min(34, (W - 48) / (b - a) * Math.min(...P.slice(1).map((v, k) => v - P[k]), b - a) - 3); g.line("m" + i, X(p), base - 8, X(p), base, { c: on(i) ? (d ? "g3" : st.bad ? "red" : "g2") : "line", w: 3 }); g.box("s" + i, X(p), base - 25, Math.max(22, s), d ? 38 : 30, { t: R[i], size: 16, bold: true, ...look(d ? "g3#" : on(i) ? (st.bad ? "red!" : "g2!") : st.cur === i ? "g0!" : "") }); g.text("p" + i, X(p), base + 18, p, { size: 13 }); });
    y = 98; note("cap", ["trên: tiền, dưới: vị trí, tím: biển điện tử", "top: money, bottom: position, purple: digital sign"]);
    if (st.l) table("t", [Array.from({ length: n }, (_, i) => (i < st.l ? L[i + 1] : "")), Array.from({ length: n }, (_, i) => (st.q ? Q[i] : ""))], (v, i, j) => (v === "" ? "-" : !i && j === st.cur ? "g0!" : !i && (j === st.from || j === st.la) || i && j === st.rb ? "g1!" : !i && st.dg < 0 && j === n - 1 && st.pick ? "g2!" : ""), { side: [["trái", "left"], ["phải", "right"]], sw: 40 });
    if (st.best !== undefined && !st.done) chips("b", [[`tốt nhất ${st.best}`, `best ${st.best}`]], () => "g2"); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
