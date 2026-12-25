const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1072, Flip Columns For Maximum Number of Equal Rows. Do not choose columns, ask each row what it needs. Two rows become uniform together exactly when they are equal or exact opposites, so just count rows with the same pattern. Viewers play, pause, step or scrub, switch language, change speed and try random small 0/1 grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[0, 1, 1, 0], [1, 0, 0, 1], [0, 0, 1, 0], [0, 1, 1, 0], [1, 1, 0, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[0, 0, 0], [0, 0, 1], [1, 1, 0]]] },
    ex1: { name: ["Một cột", "One column"], input: [[[0], [1], [0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5), b = [arr(n, () => r(0, 1)), arr(n, () => r(0, 1))]; return [arr(r(1, 6), () => { const k = r(0, 2); if (k === 2) return arr(n, () => r(0, 1)); const f = r(0, 1); return b[k].map((v) => v ^ f); })];
  },
  code: [
    ["với mỗi hàng:", "for each row:"],
    ["    ô đầu là 1:     đảo cả hàng (0 thành 1, 1 thành 0)", "    first cell is 1:     invert the row (0 to 1, 1 to 0)"],
    ["    đếm mẫu vừa có thêm 1", "    count this pattern once more"],
    ["trả về số đếm lớn nhất", "return the largest count"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = M.length, n = M[0].length, K = M.map((q) => q.map((v) => v ^ q[0]).join("")), ks = [...new Set(K)], ct = {}, S = []; K.forEach((k) => { ct[k] = (ct[k] || 0) + 1; S.push({ ...ct }); }); const answer = Math.max(...Object.values(ct)), bk = ks.find((k) => ct[k] === answer), sm = m <= 8 && n <= 8, nf = [...bk].filter((x) => x === "1").length, un = M.filter((q) => q.every((v) => v === q[0])).length;
    push(0, ["Lật cột để nhiều hàng đồng nhất", "Flip columns to make rows uniform"], ["Lật một cột là đổi 0 thành 1 và 1 thành 0 trong cả cột. Muốn nhiều hàng nhất có <b>mọi ô bằng nhau</b>.", "Flipping a column swaps 0 and 1 all along it. We want as many rows as possible with <b>all cells equal</b>."], { k: 0 });
    push(0, [`Nhiều nhất ${num(answer)} hàng`, `At most ${numE(answer)} row${es(answer)}`], [nf ? `Lật ${num(nf)} cột là được. Lúc đầu chỉ có ${num(un)} hàng đồng nhất.` : "Không cần lật cột nào.", nf ? `Flipping ${numE(nf)} column${es(nf)} does it. At first ${numE(un)} row${un === 1 ? " is" : "s are"} uniform.` : "No column has to be flipped."], { k: m, fl: 1 });
    push(1, ["Thử mọi tập cột để lật?", "Try every set of columns?"], [`${num(n)} cột có 2<sup>${num(n)}</sup>${n <= 20 ? ` = ${num(2 ** n)}` : ""} cách. Với 300 cột thì không bao giờ xong.`, `${numE(n)} column${es(n)} give 2<sup>${numE(n)}</sup>${n <= 20 ? ` = ${numE(2 ** n)}` : ""} ways. With 300 columns it never ends.`], { k: 0 });
    push(2, ["Mỗi hàng cần lật những cột nào?", "Which flips does a row need?"], ["Để thành toàn 0, phải lật đúng <b>các cột nó có số 1</b>. Để thành toàn 1, lật các cột còn lại. Vậy hai hàng <b>giống hệt</b> hoặc <b>ngược hẳn</b> nhau thì cùng được một lúc.", "To become all 0, flip exactly <b>the columns where it has a 1</b>; for all 1, the others. So two rows work together when they are <b>equal</b> or <b>exact opposites</b>."], { k: 0 });
    if (sm) K.forEach((k, i) => push(2, [`Hàng ${i + 1}: mẫu ${k}`, `Row ${i + 1}: pattern ${k}`], [`${M[i][0] ? "Ô đầu là 1 nên <b>đảo cả hàng</b>. " : "Ô đầu là 0, giữ nguyên. "}Mẫu này đã gặp ${S[i][k]} lần.`, `${M[i][0] ? "It starts with 1, so <b>invert the row</b>. " : "It starts with 0, keep it. "}This pattern has come up ${S[i][k]} time${es(S[i][k])}.`], { k: i + 1, u: i, lines: M[i][0] ? [0, 1, 2] : [0, 2] })); else push(2, ["Ghi mẫu của từng hàng", "Note each row's pattern"], [`${num(ks.length)} mẫu khác nhau.`, `${numE(ks.length)} different pattern${es(ks.length)}.`], { k: m, lines: [0, 1, 2] });
    push(2, nf ? [`Lật các cột có số 1 trong mẫu${n <= 12 ? " " + bk : ""}`, `Flip where the pattern${n <= 12 ? " " + bk : ""} has a 1`] : ["Mẫu toàn số 0: không cần lật", "All zeros: nothing to flip"], [`Cả ${num(answer)} hàng cùng mẫu đều thành toàn 0 hoặc toàn 1.`, `All ${numE(answer)} row${es(answer)} with this pattern become all 0 or all 1.`], { k: m, fl: 1, lines: [3] });
    end([`Nhiều nhất <b>${num(answer)}</b> hàng.`, `At most <b>${numE(answer)}</b> row${es(answer)}.`], ["Mỗi ô đọc một lần: <b>O(m · n)</b>.", "Each cell is read once: <b>O(m · n)</b>."], ["Hai thứ coi như nhau? Đưa chúng về <b>cùng một mẫu chuẩn</b> rồi đếm.", "Two things count as the same? Bring them to <b>one standard pattern</b>, then count."], { k: m, fl: 1 });
    return { answer, steps, M: sm ? M : [], K, ks, bk, m, n, sm, answer };
  },

  draw(st, g, { M, K, ks, bk, m, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(bảng quá lớn để vẽ)", "(grid too large to draw)"]); else { const C = ["g0", "g1", "g3", "g4"], co = (i) => C[ks.indexOf(K[i]) % 4], kw = Math.max(50, n * 10 + 18), u = Math.min(38, (W - kw - 34) / n), tw = n * u + 22 + kw, x0 = W / 2 - tw / 2, X = (j) => x0 + (j + 0.5) * u, y0 = y + 30, Y = (i) => y0 + i * 36; g.text("hk", x0 + n * u + 22 + kw / 2, y + 7, ["mẫu", "pattern"], { size: 12.5, bold: true, c: "soft" }); M.forEach((q, i) => { const ok = st.fl && K[i] === bk, s = i < st.k; q.forEach((v, j) => { const f = st.fl && bk[j] === "1", x = f ? 1 - v : v; g.box("c" + i + "." + j, X(j), Y(i), u - 4, 31, { t: String(x), size: 16, bold: true, r: 6, c: ok ? "g2" : st.fl ? "line" : s ? co(i) : "line", fill: ok ? "tint" : "pane", on: st.u === i || ok }); }); g.box("k" + i, x0 + n * u + 22 + kw / 2, Y(i), kw, 27, { t: s ? K[i] : "", size: Math.max(11, Math.min(15, ((kw - 10) / n) * 1.6)), bold: true, r: 7, c: s ? co(i) : "line", fill: s ? "tint" : "pane", on: st.u === i || ok }); }); y = Y(m - 1) + 20; if (st.fl) { for (let j = 0; j < n; j++) if (bk[j] === "1") g.text("f" + j, X(j), y + 6, ["lật", "flip"], { size: 12.5, bold: true, c: "g1" }); y += 18; } else if (st.k) { const e = K.slice(0, st.k); chips("ct", ks.filter((k) => e.includes(k)).map((k) => k + ": " + e.filter((x) => x === k).length), (v, i) => C[i % 4], { size: 13.5, h: 26 }); } }
    if (st.done) ans([`${answer} hàng`, `${answer} row${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
