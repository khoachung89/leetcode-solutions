const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2443, Sum of Number and Its Reverse. The limit is small, so simply trying every k is fast enough. Only the upper half needs trying: if a small k works, its reverse is a larger number that works as well. Viewers play, pause, step or scrub, switch language, change speed and try random numbers up to 999.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [165] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [443] },
    ex1: { name: ["Không có số nào hợp", "No number fits"], input: [63] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 9) < 5 ? (() => { const k = r(1, 300); return k + +[...String(k)].reverse().join(""); })() : r(0, 999)];
  },
  code: [
    ["với k từ num chia nguyên 2 tới num:          (nửa dưới không cần thử)", "for k from num div 2 to num:          (the lower half is not needed)"],
    ["    r = số đảo chữ số của k          (bỏ số 0 ở đầu)", "    r = the digits of k reversed          (leading zeros dropped)"],
    ["    k + r = num:   trả về đúng", "    k + r = num:   return true"],
    ["trả về sai", "return false"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const rv = (k) => +[...String(k)].reverse().join(""), h = Math.floor(N / 2), T = []; let hit = -1, cnt = 0; for (let k = h; k <= N; k++) { cnt++; if (T.length < 400) T.push({ k, r: rv(k) }); if (k + rv(k) === N) { hit = k; break; } } const answer = hit >= 0, last = answer ? hit : N, R = cnt <= 8 ? T.map((t) => t.k) : [h, h + 1, h + 2, h + 3, last - 2, last - 1, last]; const gap = cnt > 8 ? 4 : -1;
    push(0, ["Số cộng với số đảo của nó", "A number plus its reverse"], [`Có số k nào mà <b>k + số đảo của k = ${num(N)}</b> không? Số đảo thì bỏ các số 0 ở đầu.`, `Is there a k with <b>k + reverse of k = ${numE(N)}</b>? Leading zeros of the reverse are dropped.`], {});
    push(0, answer ? [`Có: k = ${num(hit)}`, `Yes: k = ${numE(hit)}`] : ["Không có", "No"], answer ? [`<b>${num(hit)} + ${num(rv(hit))} = ${num(N)}</b>.`, `<b>${numE(hit)} + ${numE(rv(hit))} = ${numE(N)}</b>.`] : ["Thử hết cũng không ra.", "Trying them all finds nothing."], answer ? { rows: [hit], win: hit } : {});
    push(1, ["Phải tìm công thức chữ số?", "Hunt for a digit formula?"], ["Làm được nhưng dễ sai vì có nhớ. Hãy <b>nhìn giới hạn trước</b>: num nhiều nhất 100.000.", "Possible, but carries make it error-prone. <b>Look at the limit first</b>: num is at most 100,000."], {});
    push(2, ["Thử hết là đủ nhanh", "Trying them all is fast enough"], ["Mỗi số đảo tốn vài bước, tất cả khoảng <b>nửa triệu bước</b>.", "Each reversal takes a few steps, about <b>half a million</b> in all."], { rg: true });
    push(2, ["Chỉ cần thử nửa trên", "Only the upper half"], ["Nếu k nhỏ mà được thì <b>số đảo của nó</b> lớn hơn và cũng được. Vậy bắt đầu từ num / 2.", "If a small k works, <b>its reverse</b> is larger and works too. So start at num / 2."], { rg: true, half: true, lines: [0] });
    R.forEach((k, i) => { const s = k + rv(k), ok = s === N; push(2, [`k = ${num(k)}: tổng ${num(s)}`, `k = ${numE(k)}: sum ${numE(s)}`], ok ? [`${num(k)} + ${num(rv(k))} = <b>${num(N)}</b>. Tìm thấy!`, `${numE(k)} + ${numE(rv(k))} = <b>${numE(N)}</b>. Found!`] : [`${num(k)} + ${num(rv(k))} khác ${num(N)}.${i === gap ? ` (Đã bỏ qua ${num(R[4] - R[3] - 1)} số ở giữa.)` : ""}`, `${numE(k)} + ${numE(rv(k))} is not ${numE(N)}.${i === gap ? ` (${numE(R[4] - R[3] - 1)} numbers in between are skipped.)` : ""}`], { rows: R.slice(0, i + 1), rg: true, half: true, at: k, win: ok ? k : -1, cur: true, lines: ok ? [0, 1, 2] : [0, 1] }); });
    end(answer ? ["Đáp án: <b>có</b>.", "The answer: <b>yes</b>."] : ["Đáp án: <b>không</b>.", "The answer: <b>no</b>."], ["Thử khoảng num / 2 số, mỗi số vài chữ số: <b>O(num log num)</b>.", "About num / 2 tries of a few digits: <b>O(num log num)</b>."], ["Trước khi tìm công thức, <b>ước lượng xem vét cạn có kịp không</b>.", "Before hunting for a formula, <b>estimate whether brute force is enough</b>."], { rows: answer ? [hit] : R, win: hit, lines: [answer ? 2 : 3] });
    return { answer, steps, N0: N, h0: h, answer, gapAt: gap >= 0 ? R[4] : -1 };
  },

  draw(st, g, { N0, h0, answer, gapAt }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const rv = (k) => +[...String(k)].reverse().join(""); if (st.rg) { const x0 = 26, x1 = W - 26, X = (v) => (N0 ? x0 + (v / N0) * (x1 - x0) : W / 2), ly = y + 16; g.line("ax", x0, ly, x1, ly, { c: "soft", w: 3 }); if (st.half) g.line("up", X(h0), ly, x1, ly, { c: "g0", w: 7 }); g.text("t0", x0, ly + 18, "0", { size: 12.5, c: "soft" }); if (st.half && N0 > 5) g.text("th", X(h0), ly + 18, String(h0), { size: 12.5, bold: true, c: "g0" }); if (N0) g.text("tn", x1, ly + 18, String(N0), { size: 12.5, c: "soft" }); if (st.at != null) g.box("at", X(st.at), ly, 13, 13, { r: 7, c: st.win >= 0 ? "g2" : "g1", fill: "solid" }); y = ly + 34; } else if (!st.rows) { chips("n", [["cần tổng", "target"], String(N0)], (_, i) => (i ? "g0!" : "g0"), { size: 17, h: 34 }); }
    if (st.rows) table("t", st.rows.flatMap((k) => { const q = [String(k), String(rv(k)), String(k + rv(k))]; return k === gapAt && st.rows.length > 1 ? [["…", "…", "…"], q] : [q]; }), (v, i, j) => { if (v === "…") return "-"; const L = st.rows.length > 1 && gapAt >= 0 && st.rows.includes(gapAt) ? [...st.rows.slice(0, 4), null, ...st.rows.slice(4)] : st.rows, k = L[i], w = k === st.win, on = st.cur && i === L.length - 1 ? "!" : ""; return w ? "g2!" : j === 2 ? "red" + on : (j ? "g3" : "g0") + on; }, { top: ["k", ["số đảo", "reverse"], ["tổng", "sum"]], max: 78, h: 26, size: 15 });
    if (st.done) ans(answer ? ["có", "yes"] : ["không", "no"]);
    g.text("floor", 0, y, "");
  },
};
