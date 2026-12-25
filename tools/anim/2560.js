const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2560, House Robber IV. Guess a limit (the line over the bars) and rob from the left every house not above it, skipping its neighbour. If k houses fit, a lower limit may do; if not, it must rise. Viewers play, pause, step or scrub, switch language, change speed and try random short rows of houses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 9, 5, 4, 5, 13, 8], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 5, 9], 2] },
    ex1: { name: ["Xen kẽ thấp cao", "Low and high in turn"], input: [[1, 9, 1, 9, 1], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9); return [arr(n, () => r(1, 14)), r(1, Math.ceil(n / 2))];
  },
  code: [
    ["thấp = A nhỏ nhất,     cao = A lớn nhất", "low = smallest A,     high = largest A"],
    ["chừng nào thấp < cao:", "while low < high:"],
    ["    c = giữa thấp và cao", "    c = halfway between low and high"],
    ["    đi từ trái:   nhà ≤ c thì lấy và bỏ qua nhà kế", "    from the left:   take each house ≤ c and skip the next"],
    ["    lấy đủ k nhà:   cao = c;     thiếu:   thấp = c + 1", "    k houses taken:   high = c;     fewer:   low = c + 1"],
    ["trả về thấp", "return low"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11 && A.every((v) => v < 1000), tk = (c) => { const P = []; let i = 0; while (i < n) { if (A[i] <= c) { P.push(i); i += 2; } else i++; } return P; }; let lo = A.reduce((a, b) => Math.min(a, b)), hi = A.reduce((a, b) => Math.max(a, b)); const l0 = lo, h0 = hi, T = []; while (lo < hi) { const c = lo + Math.floor((hi - lo) / 2), P = tk(c), ok = P.length >= k; if (ok) hi = c; else lo = c + 1; T.push({ c, P: sm ? P : [], m: P.length, ok, z: [lo, hi] }); } const answer = lo, best = sm ? tk(answer).slice(0, k) : []; let gs = null; const GP = []; if (sm) { const od = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), bl = new Set(); for (const i of od) if (!bl.has(i) && GP.length < k) { GP.push(i); bl.add(i - 1).add(i).add(i + 1); } gs = GP.length < k ? Infinity : Math.max(...GP.map((i) => A[i])); }
    push(0, [`Trộm ${num(k)} nhà không kề nhau`, `Rob ${numE(k)} house${es(k)}, no two adjacent`], ["Kết quả là <b>số lớn nhất</b> trong các nhà được chọn. Hãy làm nó nhỏ nhất.", "The result is <b>the largest number</b> among the chosen houses. Make it as small as possible."], {});
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], ["Các cột xanh lá là một cách chọn tốt nhất.", "The green bars are one best choice."], { P: best, c: answer, ok: true });
    push(1, ["Luôn lấy nhà nhỏ nhất trước?", "Always take the smallest first?"], gs != null && gs > answer ? (gs === Infinity ? [`Lấy nhà nhỏ nhất chặn hai bên, rồi <b>không đủ ${k} nhà</b>.`, `The smallest blocks both sides, and then <b>${k} no longer fit</b>.`] : [`Số lớn nhất sẽ là <b>${gs}</b>, tệ hơn ${answer}: nhà nhỏ nhất đã chặn hai nhà tốt.`, `The largest becomes <b>${gs}</b>, worse than ${answer}: the smallest blocked two good ones.`]) : ["Ở đây không sao, nhưng nhà nhỏ nhất có thể <b>chặn hai nhà tốt</b> bên cạnh.", "Fine here, but the smallest may <b>block two good houses</b> beside it."], { P: GP, bad: true });
    push(2, ["Đoán một ngưỡng c", "Guess a limit c"], ["Hỏi: chỉ dùng nhà ≤ c, có lấy đủ k nhà không? Được với c thì <b>được với mọi số lớn hơn</b>.", "Ask: using only houses ≤ c, do k fit? If c works, <b>every larger limit works</b>."], { z: [l0, h0], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`c = ${t.c}: lấy được ${t.m} nhà`, `c = ${t.c}: ${t.m} house${es(t.m)}`], t.ok ? [`Đủ ${k}. Thử ngưỡng thấp hơn: [${t.z[0]}, ${t.z[1]}].`, `Enough for ${k}. Try a lower limit: [${t.z[0]}, ${t.z[1]}].`] : [`Chưa đủ ${k}. Phải nâng ngưỡng: [${t.z[0]}, ${t.z[1]}].`, `Short of ${k}. Raise the limit: [${t.z[0]}, ${t.z[1]}].`], { ...t, lines: [2, 3, 4] })); if (!sm || !T.length) push(2, T.length ? [`Chia đôi ${T.length} lần`, `Halve ${T.length} time${es(T.length)}`] : ["Mọi nhà bằng nhau", "All houses are equal"], [`Còn lại <b>${num(answer)}</b>.`, `<b>${numE(answer)}</b> remains.`], { lines: [1, 5] });
    push(2, ["Vì sao lấy sớm là đúng?", "Why is taking early right?"], ["Lấy nhà sớm nhất chỉ chặn <b>một nhà bên phải</b>. Lấy muộn hơn không bao giờ được nhiều hơn.", "Taking the earliest blocks just <b>one house on the right</b>. Waiting never gains more."], { P: best, c: answer, ok: true, lines: [3] });
    end([`Nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest: <b>${numE(answer)}</b>.`], ["Khoảng 30 lần thử, mỗi lần một lượt: <b>O(n log M)</b>.", "About 30 guesses, one pass each: <b>O(n log M)</b>."], ["\"Làm cho cái lớn nhất nhỏ nhất\"? <b>Tìm nhị phân trên đáp án</b>.", "\"Make the largest smallest\"? <b>Binary search on the answer</b>."], { P: best, c: answer, ok: true, lines: [5] });
    return { answer, steps, A, k0: k, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k0, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const P = st.P || [], c = st.ok ? "g2" : st.bad ? "red" : "g1", cw = Math.min(42, (W - 56) / n), x0 = W / 2 - cw * n / 2 + 8, H = 100, mx = Math.max(...A), base = y + 10 + H, h = (v) => v / mx * H, X = (i) => x0 + cw * (i + 0.5); A.forEach((v, i) => { const on = P.includes(i), q = Math.max(4, h(v)); g.box("b" + i, X(i), base - q / 2, cw - 8, q, { r: 3, c: on ? c : st.c != null && v > st.c ? "soft" : "g0", fill: st.c != null && v > st.c ? "pane" : "tint", on, dash: st.c != null && v > st.c }); g.text("t" + i, X(i), base + 12, String(v), { size: 14, bold: true, c: on ? c : undefined }); }); if (st.c != null) { const yy = base - h(st.c); g.line("c", x0 - 4, yy, x0 + cw * n + 4, yy, { c: "g3", w: 2.4, layer: 2 }); g.text("cl", x0 - 8, yy, String(st.c), { size: 13, bold: true, c: "g3", a: "end" }); } y = base + 28; if (st.m != null) chips("z", [[`${st.m} nhà, cần ${k0}`, `${st.m} of ${k0} houses`], [`còn ${st.z[0]} … ${st.z[1]}`, `left ${st.z[0]} … ${st.z[1]}`]], (_, i) => (i ? "" : st.ok ? "g2!" : "red!"), { size: 13 }); else if (st.z) chips("z", [[`khoảng ${st.z[0]} … ${st.z[1]}`, `range ${st.z[0]} … ${st.z[1]}`]], () => "", { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
