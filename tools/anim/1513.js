const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1513, Number of Substrings With Only 1s. Count every piece at its last character. If the current run of 1s has length r, exactly r pieces made only of 1s end here, so add r and move on. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 0 and 1.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1101111"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["0110111"] },
    ex1: { name: ["Không có hai số 1 kề nhau", "No two 1s together"], input: ["10101"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => (r(0, 2) ? 1 : 0)).join("")];
  },
  code: [
    ["dài = 0,     tổng = 0", "run = 0,     total = 0"],
    ["với mỗi ký tự c:", "for each character c:"],
    ["    c là 1:     dài + 1", "    c is 1:     run + 1"],
    ["    c là 0:     dài = 0", "    c is 0:     run = 0"],
    ["    tổng + dài          (số đoạn toàn số 1 kết thúc tại đây)", "    total + run          (pieces of 1s that end here)"],
    ["trả về tổng mod 1.000.000.007", "return total mod 1,000,000,007"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, T = [], R = []; let run = 0, tot = 0, mx = 0; for (let i = 0; i < n; i++) { run = s[i] === "1" ? run + 1 : 0; tot += run; mx = Math.max(mx, run); if (sm) { R.push(run); T.push({ i, run, tot }); } } const answer = tot % 1000000007, ones = s.split("1").length - 1;
    push(0, ["Các đoạn chỉ gồm số 1", "Pieces made only of 1s"], ["Đếm các <b>đoạn liền nhau chỉ có số 1</b>. Hai đoạn ở hai chỗ khác nhau tính là hai.", "Count the <b>consecutive pieces holding only 1s</b>. Pieces at different places count separately."], { k: 0 });
    push(0, [`Có ${num(answer)} đoạn`, `${numE(answer)} piece${es(answer)}`], tot ? [`${num(ones)} đoạn dài 1${tot > ones ? ", còn lại là các đoạn dài hơn" : ""}${tot > answer ? "; đã lấy dư theo 1.000.000.007" : ""}.`, `${numE(ones)} of length 1${tot > ones ? ", the rest are longer" : ""}${tot > answer ? "; taken mod 1,000,000,007" : ""}.`] : ["Không có số 1 nào.", "There is no 1 at all."], { k: 0 });
    push(1, ["Xét từng đoạn một?", "Check each piece?"], [`Dãy 100.000 ký tự có khoảng <b>5 tỉ</b> đoạn, không xét hết được.`, "A string of 100,000 characters has about <b>5 billion</b> pieces, too many to check."], { k: 0 });
    push(2, ["Đếm mỗi đoạn ở ký tự cuối", "Count each piece at its last character"], ["Đứng ở cuối một dãy <b>r</b> số 1 liền nhau thì có đúng <b>r</b> đoạn kết thúc tại đó: dài 1, dài 2, …, dài r.", "At the end of <b>r</b> 1s in a row, exactly <b>r</b> pieces end there: of length 1, 2, …, r."], { k: 0, tot: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.run ? [`Dãy đang dài ${t.run}: thêm ${t.run} đoạn`, `Run of ${t.run}: ${t.run} more piece${es(t.run)}`] : ["Gặp 0: dãy bị đứt", "A 0 breaks the run"], t.run ? [`Mỗi vạch bên dưới là một đoạn kết thúc ở đây. Tổng ${t.tot}.`, `Each bar below is a piece ending here. Total ${t.tot}.`] : ["Không đoạn nào kết thúc ở đây. Đếm lại từ 0.", "No piece ends here. The run restarts at 0."], { k: t.i + 1, i: t.i, r: t.run, tot: t.tot, lines: t.run ? [1, 2, 4] : [1, 3, 4] })); else push(2, ["Một lượt từ trái sang", "One pass from the left"], ["Chỉ nhớ độ dài dãy số 1 hiện tại.", "Only the length of the current run is kept."], { k: 0, lines: [1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> piece${es(answer)}.`], ["Một lượt, hai con số: <b>O(n)</b>.", "One pass, two numbers: <b>O(n)</b>."], ["Đếm đoạn con? Gom chúng theo <b>chỗ kết thúc</b>, mỗi đoạn được đếm đúng một lần.", "Counting pieces? Group them by <b>where they end</b>, so each is counted once."], { k: n, tot, lines: [5] });
    return { answer, steps, s: sm ? s : "", R, mx, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, R, mx, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const sw = 84, u = Math.min(44, (W - sw - 12) / n), x0 = (W + sw) / 2 - (n * u) / 2, X = (i) => x0 + (i + 0.5) * u, y0 = y + 24, y1 = y0 + 48; [...s].forEach((c, i) => { const inr = st.r && i > st.i - st.r && i <= st.i; g.box("a" + i, X(i), y0, u - 6, 38, { t: c, size: 18, bold: true, r: 7, c: inr ? "g1" : c === "1" ? "g0" : "line", fill: c === "1" ? "tint" : "pane", on: st.i === i }); }); y = y0 + 26; if (st.tot != null) { g.text("ll", x0 - 12, y1, ["tới đây", "end here"], { size: 12.5, c: "soft", a: "end" }); R.forEach((v, i) => { const sh = i < st.k; g.box("r" + i, X(i), y1, u - 6, 30, { t: sh ? String(v) : "", size: 15.5, bold: true, r: 7, c: sh && v ? (st.i === i ? "g1" : "g2") : "line", fill: sh && v ? "tint" : "pane", dash: !sh, on: st.i === i }); }); const y2 = y1 + 28; if (st.r) for (let q = 1; q <= st.r; q++) g.line("p" + q, X(st.i - q + 1) - u / 2 + 6, y2 + (q - 1) * 11, X(st.i) + u / 2 - 6, y2 + (q - 1) * 11, { c: "g1", w: 5 }); y = y2 + mx * 11 + 2; chips("sc", [g.t(["tổng: ", "total: "]) + st.tot], () => "g2", { size: 15.5, h: 32 }); } }
    if (st.done) ans([`${out} đoạn`, outE]);
    g.text("floor", 0, y, "");
  },
};
