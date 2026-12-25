const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2125, Number of Laser Beams in a Bank. Columns do not matter, each row is just a number of devices. Empty rows let the beams through, any other row blocks them, so multiply the counts of neighbouring non-empty rows. Viewers play, pause, step or scrub, switch language, change speed and try random small banks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["10110", "00000", "01001", "00100", "11000"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["011001", "000000", "010100", "001000"]] },
    ex1: { name: ["Chỉ một hàng có thiết bị", "Only one row has devices"], input: [["000", "111", "000"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6); return [arr(r(1, 6), () => (r(0, 3) ? arr(n, () => (r(0, 2) ? "0" : "1")).join("") : "0".repeat(n)))];
  },
  code: [
    ["tổng = 0,     trước = 0          (số thiết bị của hàng không rỗng gần nhất)", "total = 0,     prev = 0          (devices in the last non-empty row)"],
    ["với mỗi hàng:", "for each row:"],
    ["    c = số thiết bị trong hàng;     c = 0 thì bỏ qua", "    c = devices in the row;     skip it if c = 0"],
    ["    tổng += trước × c,     trước = c", "    total += prev × c,     prev = c"],
    ["trả về tổng", "return total"],
  ],

  record([B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = B.length, n = B[0].length, sm = m <= 7 && n <= 8, K = B.map((q) => [...q].filter((c) => c === "1").length), T = [], P = []; let answer = 0, pv = 0, pi = null; for (let i = 0; i < m; i++) { const c = K[i]; if (c) { const add = pv * c; answer += add; if (pi !== null) P.push([pi, i]); if (sm) T.push({ i, c, pi, pv, add, t: answer, P: P.length }); pv = c; pi = i; } else if (sm) T.push({ i, c, t: answer, P: P.length }); } let all = 0; { let s = 0; K.forEach((c) => { all += s * c; s += c; }); } const ds = K.reduce((a, b) => a + b, 0);
    push(0, ["Có bao nhiêu tia laser?", "How many laser beams?"], ["Hai thiết bị ● ở hai hàng khác nhau nối được một tia khi mọi hàng <b>nằm giữa đều trống</b>.", "Two devices ● in different rows share a beam when all rows <b>in between are empty</b>."], { P: 0 });
    push(0, [`Có ${num(answer)} tia`, `${numE(answer)} beam${es(answer)}`], answer ? ["Mỗi đường là một tia.", "Each line is a beam."] : ["Không có hai hàng nào nối được.", "No two rows can be connected."], { P: P.length });
    push(1, ["Nối mọi cặp khác hàng?", "Connect every pair in different rows?"], all > answer ? [`Được <b>${num(all)}</b>, nhưng tia không xuyên qua hàng có thiết bị. Chỉ có ${num(answer)}.`, `That gives <b>${numE(all)}</b>, but beams cannot cross a row with devices. There are only ${numE(answer)}.`] : ["Lần này đúng, nhưng hàng có thiết bị sẽ <b>chắn mất</b> tia.", "Right this time, but a row with devices <b>blocks</b> beams."], { P: 0 });
    push(2, ["Mỗi hàng chỉ là một con số", "Each row is just a number"], ["Cột không quan trọng. Hàng trống coi như không có. Hai hàng kế nhau có a và b thiết bị thì có <b>a × b</b> tia.", "Columns are irrelevant and empty rows vanish. Neighbouring rows with a and b devices share <b>a × b</b> beams."], { P: 0, k: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.c ? [`Hàng ${t.i}: ${t.c} thiết bị`, `Row ${t.i}: ${t.c} device${es(t.c)}`] : [`Hàng ${t.i}: trống`, `Row ${t.i}: empty`], !t.c ? ["Bỏ qua, tia đi xuyên qua.", "Skip it, beams pass through."] : t.pi == null ? ["Hàng đầu tiên có thiết bị, chưa nối với ai.", "The first row with devices, nothing to connect yet."] : [`Nối với hàng ${t.pi}: ${t.pv} × ${t.c} = <b>${t.add}</b>. Tổng ${t.t}.`, `Connect to row ${t.pi}: ${t.pv} × ${t.c} = <b>${t.add}</b>. Total ${t.t}.`], { P: t.P, hot: t.pi != null, k: t.i + 1, i: t.i, pi: t.pi ?? null, t: t.t, lines: t.c ? [1, 2, 3] : [1, 2] })); else push(2, ["Đếm từng hàng", "Count row by row"], [`Tổng cộng ${num(ds)} thiết bị.`, `${numE(ds)} devices in all.`], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> tia.`, `<b>${numE(answer)}</b> beam${es(answer)}.`], ["Mỗi ô đọc một lần: <b>O(m·n)</b>.", "Each cell read once: <b>O(m·n)</b>."], ["Đếm cặp giữa hai nhóm? <b>Nhân hai số lượng</b>, đừng liệt kê.", "Counting pairs between two groups? <b>Multiply the sizes</b>, do not list them."], { P: P.length, k: m, lines: [4] });
    return { answer, steps, B: sm ? B : [], K: sm ? K : [], P, n, m, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { B, K, P, n, m, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(sơ đồ quá lớn để vẽ)", "(plan too large to draw)"]); else { const sw = 44, s = Math.min(48, (W - sw - 10) / n), h = Math.min(50, 280 / m), x0 = W / 2 - (s * n + sw) / 2, X = (j) => x0 + (j + 0.5) * s, y0 = y + h / 2 + 4, Y = (i) => y0 + i * h; P.slice(0, st.P).forEach(([a, b], z) => { const hot = st.hot && z === st.P - 1; for (let i = 0; i < n; i++) if (B[a][i] === "1") for (let j = 0; j < n; j++) if (B[b][j] === "1") g.line(`b${z}_${i}_${j}`, X(i), Y(a), X(j), Y(b), { c: hot ? "red" : "g1", w: hot ? 2.2 : 1.6 }); }); B.forEach((q, i) => { const cur = st.i === i, on = i < (st.k || 0), pr = st.pi === i; g.box("r" + i, x0 + (s * n) / 2, Y(i), s * n, Math.min(h - 6, 34), { t: "", r: 6, c: cur ? "g1" : pr ? "g3" : "line", fill: "none", on: cur, layer: 0 }); [...q].forEach((c, j) => { if (c === "1") g.box(`d${i}_${j}`, X(j), Y(i), 17, 17, { t: "", r: 9, c: cur ? "g1" : pr ? "g3" : "g0", fill: "solid" }); else g.box(`d${i}_${j}`, X(j), Y(i), 5, 5, { t: "", r: 3, c: "line", fill: "solid" }); }); if (on) g.box("k" + i, x0 + s * n + sw / 2 + 2, Y(i), 28, 26, { t: String(K[i]), size: 15, bold: true, r: 5, c: K[i] ? "g2" : "line", ink: K[i] ? undefined : "soft", fill: K[i] ? "tint" : "pane", on: cur || pr }); }); y = Y(m - 1) + h / 2 + 8; if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g2", { size: 14, h: 27 }); }
    if (st.done) ans([`${out} tia`, `${outE} beam${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
