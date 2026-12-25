const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3332, Maximum Points Tourist Can Earn. What happens next depends only on the city you are in, not on how the points were earned. So for every city keep the best total so far, and build the next day from it. Viewers play, pause, step or scrub, switch language, change speed and try random small trips.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [3, 3, [[3, 1, 4], [2, 5, 1], [1, 2, 6]], [[0, 4, 2], [1, 0, 5], [3, 6, 0]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3, 2, [[3, 4, 2], [2, 1, 2]], [[0, 2, 1], [2, 0, 4], [3, 2, 0]]] },
    ex1: { name: ["Qua lại hai thành phố", "Back and forth"], input: [2, 2, [[1, 1], [1, 1]], [[0, 10], [10, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 3), k = r(2, 3); return [n, k, arr(k, () => arr(n, () => r(1, 9))), Array.from({ length: n }, (_, i) => Array.from({ length: n }, (_, j) => (i === j ? 0 : r(0, 9))))];
  },
  code: [
    ["tốt nhất[c] = 0 với mọi thành phố c          (xuất phát ở đâu cũng được)", "best[c] = 0 for every city c          (start anywhere)"],
    ["với mỗi ngày:", "for each day:"],
    ["    với mỗi thành phố đích c:", "    for each destination city c:"],
    ["        ở lại:   tốt nhất[c] + điểm ở lại c hôm nay", "        stay:   best[c] + today's stay points of c"],
    ["        đi từ thành phố khác a:   tốt nhất[a] + điểm đi a → c", "        travel from another city a:   best[a] + points for a → c"],
    ["        mới[c] = lớn nhất trong các cách đó", "        new[c] = the largest of these"],
    ["trả về số lớn nhất trong tốt nhất", "return the largest best"],
  ],

  record([n, k, S, V]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = "ABCD", sm = n <= 4 && k <= 4, B = [Array(n).fill(0)], F = [], T = []; for (let d = 0; d < k; d++) { const b = B[d], x = [], f = []; for (let c = 0; c < n; c++) { let v = b[c] + S[d][c], p = c; for (let a = 0; a < n; a++) if (a !== c && b[a] + V[a][c] > v) { v = b[a] + V[a][c]; p = a; } x.push(v); f.push(p); if (sm) T.push({ d, c, w: Array.from({ length: n }, (_, a) => (a === c ? S[d][c] : V[a][c])), p, v }); } B.push(x); F.push(f); } const answer = Math.max(...B[k]), W1 = [B[k].indexOf(answer)]; for (let d = k - 1; d >= 0; d--) W1.unshift(F[d][W1[0]]); const wt = (d) => (W1[d] === W1[d + 1] ? S[d][W1[d]] : V[W1[d]][W1[d + 1]]);
    push(0, [`${num(k)} ngày, ${num(n)} thành phố`, `${numE(k)} day${es(k)}, ${numE(n)} cit${n === 1 ? "y" : "ies"}`], ["Mỗi ngày hoặc <b>ở lại</b> và nhận điểm của hôm đó, hoặc <b>đi</b> thành phố khác và nhận điểm chuyến đi.", "Each day either <b>stay</b> for that day's points, or <b>travel</b> to another city for the trip's points."], { inp: true });
    push(0, [`Nhiều nhất ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], sm ? [`Lộ trình <b>${W1.map((c) => L[c]).join(" → ")}</b>: ${Array.from({ length: k }, (_, d) => wt(d)).join(" + ")}.`, `Route <b>${W1.map((c) => L[c]).join(" → ")}</b>: ${Array.from({ length: k }, (_, d) => wt(d)).join(" + ")}.`] : ["Đó là lộ trình tốt nhất.", "That is the best route."], { inp: true });
    push(1, ["Thử mọi lộ trình?", "Try every route?"], ["Mỗi ngày n lựa chọn: <b>nᵏ⁺¹</b> lộ trình.", "n choices a day: <b>nᵏ⁺¹</b> routes."], { inp: true });
    push(1, ["Mỗi ngày chọn điểm cao nhất?", "Take the highest points each day?"], ["Có thể đưa ta tới thành phố <b>kém điểm về sau</b>.", "That may leave us in a city that <b>pays poorly later</b>."], { inp: true });
    push(2, ["Chỉ cần biết đang ở đâu", "Only where you are matters"], ["Điểm đã kiếm không ảnh hưởng ngày sau. Mỗi thành phố chỉ giữ <b>một tổng tốt nhất</b>.", "Points already earned do not affect later days. Keep <b>one best total</b> per city."], { g: true, d: -1, c: n, lines: [0] });
    T.forEach((t) => { const b = B[t.d]; push(2, [`Ngày ${t.d + 1}, tới ${L[t.c]}: ${num(t.v)}`, `Day ${t.d + 1}, reach ${L[t.c]}: ${numE(t.v)}`], [`${t.w.map((w, a) => `${L[a]}: ${b[a]} + ${w}`).join(", ")}. Lớn nhất là <b>${num(t.v)}</b>, ${t.p === t.c ? "ở lại" : `đi từ ${L[t.p]}`}.`, `${t.w.map((w, a) => `${L[a]}: ${b[a]} + ${w}`).join(", ")}. The largest is <b>${numE(t.v)}</b>, ${t.p === t.c ? "by staying" : `coming from ${L[t.p]}`}.`], { g: true, ...t, lines: [1, 2, 3, 4, 5] }); }); if (!sm) push(2, ["Tính lần lượt từng ngày", "Go day by day"], ["Mỗi thành phố đích xét mọi thành phố hôm trước.", "Each destination looks at every city of the day before."], { lines: [1, 2, 3, 4, 5] });
    end([`Nhiều nhất <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Mỗi ngày xét mọi cặp thành phố: <b>O(k × n²)</b>.", "Every pair of cities each day: <b>O(k × n²)</b>."], ["Đi theo từng ngày? Giữ <b>tổng tốt nhất cho mỗi chỗ đứng</b>.", "Moving day by day? Keep <b>the best total for each place</b>."], { g: true, d: k, c: 0, P: true, lines: [6] });
    return { answer, steps, n, k, S, V, B, W1, sm };
  },

  draw(st, g, { n, k, S, V, B, W1, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều thành phố hoặc ngày để vẽ)", "(too many cities or days to draw)"]); else { const L = "ABCD", top = [...L].slice(0, n); if (st.inp) { note("i1", ["điểm ở lại từng ngày:", "points for staying, each day:"], { size: 13 }); table("s", S, () => "g0", { top, side: S.map((_, d) => g.t([`ngày ${d + 1}`, `day ${d + 1}`])), sw: 50, max: 44, h: 27 }); y += 4; note("i2", ["điểm đi từ hàng tới cột:", "points for going from row to column:"], { size: 13 }); table("v", V.map((w, i) => w.map((v, j) => (i === j ? "" : v))), (_, i, j) => (i === j ? "-" : "g1"), { top, side: top, sw: 50, max: 44, h: 27 }); }
    if (st.g) { const dx = Math.min(130, (W - 76) / k), dy = 62, x0 = W / 2 - dx * k / 2 + 12, y0 = y + 36, X = (d) => x0 + d * dx, Y = (c) => y0 + c * dy, kn = (d, c) => d < st.d + 1 || (d === st.d + 1 && c <= st.c); for (let d = 0; d <= k; d++) g.text("h" + d, X(d), y + 6, d ? [`ngày ${d}`, `day ${d}`] : ["đầu", "start"], { size: 12.5 }); for (let c = 0; c < n; c++) g.text("l" + c, X(0) - 32, Y(c), L[c], { size: 15, bold: true });
    for (let d = 0; d < k; d++) for (let a = 0; a < n; a++) for (let c = 0; c < n; c++) { const on = st.d === d && st.c === c && st.w, pk = on && st.p === a, gd = st.P && W1[d] === a && W1[d + 1] === c, ux = X(d + 1) - X(d), uy = Y(c) - Y(a), q = Math.hypot(ux, uy); g.line("e" + d + "_" + a + "_" + c, X(d) + ux / q * 19, Y(a) + uy / q * 19, X(d + 1) - ux / q * 19, Y(c) - uy / q * 19, { c: gd || pk ? "g2" : on ? "g1" : "line", w: gd || pk ? 5 : on ? 3 : 1 }); if (on || gd) { const t = "+" + (a === c ? S[d][c] : V[a][c]); g.box("w" + d + "_" + a + "_" + c, X(d) + ux * 0.42, Y(a) + uy * 0.42, t.length * 8 + 4, 17, { t, size: 13, bold: true, r: 4, layer: 2, edge: 0, ink: gd || pk ? "g2" : "g1" }); } }
    for (let d = 0; d <= k; d++) for (let c = 0; c < n; c++) { const cur = st.d + 1 === d && st.c === c && st.w; g.box("n" + d + "_" + c, X(d), Y(c), 36, 36, { t: st.P || kn(d, c) ? B[d][c] : "", size: 15, bold: true, r: 18, ...look(st.P ? (W1[d] === c ? "g2!" : "g0") : cur ? "g2!" : st.w && d === st.d ? "g0!" : kn(d, c) ? "g0" : "-") }); } y = Y(n - 1) + 26; note("n", ["ngang: ở lại; chéo: đi thành phố khác", "flat: stay; slanted: travel"], { size: 13 }); } }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
