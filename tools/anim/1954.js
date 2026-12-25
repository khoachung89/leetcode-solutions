const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1954, Minimum Garden Perimeter to Collect Enough Apples. The sum of |i| + |j| splits into two equal halves, and every row adds the same amount, so the apples inside a square have a short formula. It grows with the square, so the smallest square is found by halving. Viewers play, pause, step or scrub, switch language, change speed and try random values of neededApples.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [100] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    ex1: { name: ["Rất nhiều táo", "A lot of apples"], input: [1000000000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 1) ? r(1, 400) : r(1, 1000000000)];
  },
  code: [
    ["táo(k) = 2 × k × (k + 1) × (2k + 1)", "apples(k) = 2 × k × (k + 1) × (2k + 1)"],
    ["thấp = 1,     cao = 100.000", "low = 1,     high = 100,000"],
    ["khi thấp < cao:     giữa = (thấp + cao) / 2", "while low < high:     mid = (low + high) / 2"],
    ["    táo(giữa) đủ:     cao = giữa,     còn không:     thấp = giữa + 1", "    apples(mid) enough:     high = mid,     else:     low = mid + 1"],
    ["trả về 8 × thấp", "return 8 × low"],
  ],

  record([need]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const f = (k) => 2 * k * (k + 1) * (2 * k + 1); let lo = 1, hi = 100000; const T = []; while (lo < hi) { const m = Math.floor((lo + hi) / 2), ok = f(m) >= need; T.push([m, f(m), ok]); if (ok) hi = m; else lo = m + 1; } const k = lo, answer = 8 * k, sm = k <= 3, q = sm ? k : 3, big = (v) => v >= 1e10 ? [`≈ ${(v / 1e12).toFixed(2).replace(".", ",")} nghìn tỉ`, `≈ ${(v / 1e12).toFixed(2)} trillion`] : [num(v), numE(v)], F = f(k), G = f(k - 1);
    push(0, ["Rào một vườn vuông quanh gốc toạ độ", "Fence a square around the origin"], [`Điểm (i, j) có cây cho |i| + |j| quả. Hình vuông có tâm ở gốc cần chứa ít nhất <b>${num(need)}</b> quả, kể cả trên hàng rào. Chu vi nhỏ nhất?`, `The tree at (i, j) gives |i| + |j| apples. The square centred at the origin must hold at least <b>${numE(need)}</b>, fence included. The smallest perimeter?`], { k: 0 });
    push(0, [`Chu vi nhỏ nhất: ${num(answer)}`, `Smallest perimeter: ${numE(answer)}`], [`Vườn vươn ra <b>${num(k)}</b> về mỗi phía, mỗi cạnh dài ${num(2 * k)}.`, `The garden reaches <b>${numE(k)}</b> each way, so each side is ${numE(2 * k)} long.`], { k: q, big: !sm });
    push(1, ["Cộng từng cây một?", "Add up tree by tree?"], [`Vườn vươn ra k có (2k + 1)² cây. Cần 10¹⁵ quả thì k gần 63.000: <b>khoảng 16 tỉ cây</b>.`, `Reaching out k means (2k + 1)² trees. For 10¹⁵ apples k is near 63,000: <b>about 16 billion trees</b>.`], { k: q });
    push(2, ["Tách |i| và |j| ra", "Split |i| from |j|"], [`Chỉ tính phần |i| thôi: mỗi hàng cộng được <b>k × (k + 1)</b> = ${q * (q + 1)}.`, `Count only the |i| part: every row adds up to <b>k × (k + 1)</b> = ${q * (q + 1)}.`], { k: q, mode: 1, lines: [0] });
    push(2, ["Mọi hàng như nhau, |j| cũng y hệt", "All rows are equal, and |j| is the same"], [`${2 * q + 1} hàng × ${q * (q + 1)} = ${(2 * q + 1) * q * (q + 1)}, rồi nhân đôi: <b>${f(q)}</b> quả.`, `${2 * q + 1} rows × ${q * (q + 1)} = ${(2 * q + 1) * q * (q + 1)}, then double it: <b>${f(q)}</b> apples.`], { k: q, mode: 1, all: true, f: f(q), lines: [0] });
    if (sm) for (let x = 1; x <= k; x++) push(2, [`k = ${x}: ${f(x)} quả`, `k = ${x}: ${f(x)} apples`], f(x) >= need ? [`Đủ ${num(need)}. Đây là vườn nhỏ nhất.`, `That covers ${numE(need)}. This is the smallest garden.`] : [`Chưa đủ ${num(need)}.`, `Not enough for ${numE(need)}.`], { k: x, f: f(x), no: f(x) < need, lines: [0] });
    push(2, ["k càng lớn thì càng nhiều táo", "Larger k, more apples"], [`Vậy <b>chia đôi</b> khoảng 1 … 100.000: chỉ ${T.length} lần thử. Đây là mấy lần cuối.`, `So <b>halve</b> the range 1 … 100,000: just ${T.length} tries. Here are the last ones.`], { T: T.slice(-5).map(([m, v, ok]) => [[`k = ${num(m)}`, `k = ${numE(m)}`], big(v), ok]), lines: [1, 2, 3] });
    end([`Chu vi nhỏ nhất là 8 × ${num(k)} = <b>${num(answer)}</b>.`, `The smallest perimeter is 8 × ${numE(k)} = <b>${numE(answer)}</b>.`], [`Chia đôi: khoảng <b>17 lần thử</b>, mỗi lần O(1).`, "Halving: about <b>17 tries</b>, each O(1)."], ["Tổng gồm hai phần độc lập? <b>Tính từng phần</b> rồi cộng lại.", "A sum of independent parts? <b>Total each part</b> on its own."], { k: q, big: !sm, lines: [4] });
    return { answer, steps, k: k, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.T) { y += 14; st.T.forEach(([m, v, ok], i) => { const yy = y + 16 + i * 34, c = ok ? "g2" : "red"; g.box("m" + i, W / 2 - 72, yy, 116, 28, { t: m, size: 14, bold: true, r: 6, c, fill: "tint" }); g.text("v" + i, W / 2 + 64, yy, [`${v[0]} ${ok ? "✓" : "✗"}`, `${v[1]} ${ok ? "✓" : "✗"}`], { size: 14, bold: true, c }); }); y += 14 + st.T.length * 34; } else { const s = Math.min(31, (W - 60) / 7), cx = W / 2 - (st.mode ? 18 : 0), cy = y + 8 + 3.5 * s, k = st.k; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) { const inn = Math.max(Math.abs(i), Math.abs(j)) <= k, v = st.mode ? Math.abs(i) : Math.abs(i) + Math.abs(j); g.box(`t${i}_${j}`, cx + i * s, cy - j * s, 22, 22, { t: String(v), size: 13, bold: inn, r: 11, c: inn ? (st.no ? "g1" : st.mode ? "g3" : "g2") : "line", fill: inn ? "tint" : "pane", dim: false }); } if (k) g.box("sq", cx, cy, 2 * k * s, 2 * k * s, { t: "", r: 2, c: st.no ? "g1" : "g0", fill: "none", on: true, layer: 0 }); if (st.mode) for (let j = -k; j <= k; j++) if (st.all || j === k) g.text("s" + j, cx + 3 * s + 28, cy - j * s, `= ${k * (k + 1)}`, { size: 14, bold: true, c: "g3" }); y = cy + 3.5 * s + 10; if (st.f) chips("f", [[`${st.f} quả`, `${st.f} apples`]], () => (st.no ? "g1" : "g2"), { size: 14, h: 27 }); if (st.big) note("n", ["(hình chỉ vẽ phần giữa vườn)", "(only the middle of the garden is drawn)"], { size: 12.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
