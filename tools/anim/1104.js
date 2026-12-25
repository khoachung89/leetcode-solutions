const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1104, Path In Zigzag Labelled Binary Tree. The row above is numbered from the other side. So first count the label from that side (row start + row end − label), then halve it as in any ordinary tree. Viewers play, pause, step or scrub, switch language, change speed and try random labels up to 31.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [14] },
    ex1: { name: ["Bên phải tầng 4", "Right side of row 4"], input: [9] },
    ex2: { name: ["Gốc", "The root"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 31)];
  },
  code: [
    ["tìm tầng chứa nhãn:     từ đầu tới cuối = 2 × đầu − 1", "find the row of the label:     from start to end = 2 × start − 1"],
    ["lặp tới khi qua gốc:", "repeat until past the root:"],
    ["    ghi nhãn vào đường đi", "    note the label on the path"],
    ["    đếm từ phía bên kia:     gương = đầu + cuối − nhãn", "    count from the other side:     mirror = start + end − label"],
    ["    nhãn = gương / 2 (bỏ lẻ),     lên một tầng", "    label = mirror / 2 (rounded down),     go up one row"],
    ["trả về đường đi, viết ngược lại", "return the path, reversed"],
  ],

  record([x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [], T = []; let s = 1; while (s * 2 <= x) s *= 2; let a = x, b = s; while (a >= 1) { P.push(a); const e = 2 * b - 1, m = b + e - a; T.push({ a, s: b, e, m, p: Math.floor(m / 2) }); a = Math.floor(m / 2); b = Math.floor(b / 2); if (b < 1) break; } const answer = [...P].reverse(), D = P.length, sm = D <= 5, wr = []; let w = x; while (w >= 1) { wr.unshift(w); w = Math.floor(w / 2); } const same = wr.join() === answer.join();
    push(0, [`Đường từ gốc tới ${num(x)}`, `The path from the root to ${numE(x)}`], ["Tầng lẻ đánh số <b>từ trái sang</b>, tầng chẵn <b>từ phải sang</b>. Liệt kê các nhãn từ gốc xuống.", "Odd rows are numbered <b>from the left</b>, even rows <b>from the right</b>. List the labels from the root down."], { k: 0 });
    push(0, D <= 6 ? [`Kết quả: ${answer.map(num).join(", ")}`, `Result: ${answer.map(numE).join(", ")}`] : [`Kết quả có ${D} nhãn`, `The result has ${D} labels`], ["Mỗi tầng đúng một nhãn.", "Exactly one label per row."], { k: D });
    push(1, ["Cha của x là x / 2?", "Is the parent of x simply x / 2?"], [`Đúng với cây đánh số thường. Ở đây chia đôi mãi được ${wr.length <= 6 ? wr.map(num).join(", ") : "một dãy khác"}: ${same ? "lần này trùng, nhưng chỉ là may." : "<b>sai</b>, vì các tầng đổi chiều."}`, `True with ordinary numbering. Halving here gives ${wr.length <= 6 ? wr.map(numE).join(", ") : "another list"}: ${same ? "the same this time, but only by luck." : "<b>wrong</b>, since the rows switch sides."}`], { k: 0, w: wr, bad: !same });
    push(2, ["Đếm từ phía bên kia", "Count from the other side"], ["Tầng trên đánh số từ phía ngược lại. Nếu tầng này cũng đếm từ phía đó thì hai tầng cùng chiều, và <b>chia đôi lại đúng</b>.", "The row above starts from the opposite side. Count this row from that side too and both agree, so <b>halving works again</b>."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, t.a === 1 ? ["Tới gốc: 1", "The root: 1"] : [`Từ ${t.a}: gương ${t.m}, cha ${t.p}`, `From ${t.a}: mirror ${t.m}, parent ${t.p}`], t.a === 1 ? ["Dừng, rồi viết ngược đường đi.", "Stop, then reverse the path."] : [`Tầng này từ ${t.s} tới ${t.e}. Đếm từ phía kia, ${t.a} là ${t.s} + ${t.e} − ${t.a} = <b>${t.m}</b>. Chia đôi: <b>${t.p}</b>.`, `This row runs from ${t.s} to ${t.e}. From the other side ${t.a} is ${t.s} + ${t.e} − ${t.a} = <b>${t.m}</b>. Halved: <b>${t.p}</b>.`], { k: i + 1, cu: t.a, mi: t.a === 1 ? 0 : t.m, lines: t.a === 1 ? [1, 2, 5] : [1, 2, 3, 4] })); else push(2, ["Leo từng tầng một", "Climb row by row"], [`${D} tầng.`, `${D} rows.`], { k: D, lines: [1, 2, 3, 4] });
    end([D <= 6 ? `<b>${answer.join(", ")}</b>` : `Đường đi có <b>${D}</b> nhãn.`, D <= 6 ? `<b>${answer.join(", ")}</b>` : `The path has <b>${D}</b> labels.`], ["Mỗi tầng một phép tính: <b>O(log nhãn)</b>, không cần dựng cây.", "One small sum per row: <b>O(log label)</b>, and no tree is built."], ["Thứ tự bị đảo? Dùng <b>gương: đầu + cuối − x</b> để về lại cách đánh số quen thuộc.", "Order reversed? The <b>mirror, start + end − x</b>, brings back the familiar numbering."], { k: D });
    return { answer, steps, P, D, sm, tx: D <= 6 ? answer.join(" → ") : "", answer };
  },

  draw(st, g, { P, D, sm, tx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) chips("pp", answer.map(String), (v, i) => (i >= D - st.k ? "g2" : "line"), { size: 13, h: 26 }); else { const L = D, m = 1 << (L - 1), sw = 24, u = Math.min(46, (W - sw - 6) / m), x0 = sw + (W - sw - 6 - m * u) / 2, r = Math.max(8.8, Math.min(16, u / 2 - 0.6)), y0 = y + 18, dy = 50, XY = (v) => { const d = 31 - Math.clz32(v), s = 1 << d, k = d % 2 ? 2 * s - 1 - v : v - s; return [x0 + ((k + 0.5) * m * u) / s, y0 + d * dy, d, k]; }, on = new Set(P.slice(0, st.k)), wr = new Set(st.w || []); const at = (d, k) => { const s = 1 << d; return d % 2 ? 2 * s - 1 - k : s + k; }; for (let d = 1; d < L; d++) for (let k = 0; k < 1 << d; k++) { const a = at(d, k), b = at(d - 1, k >> 1), [x1, y1] = XY(a), [x2, y2] = XY(b), hot = on.has(a) && (on.has(b) || st.cu === a); g.line("e" + a, x2, y2, x1, y1, { c: hot ? "g2" : "line", w: hot ? 3 : 1.3 }); } for (let d = 0; d < L; d++) { g.text("a" + d, 11, y0 + d * dy, d % 2 ? "←" : "→", { size: 17, bold: true, c: d % 2 ? "g1" : "g0" }); for (let k = 0; k < 1 << d; k++) { const v = at(d, k), [x, yy] = XY(v), h = on.has(v), c = st.mi === v && v !== st.cu ? "g3" : wr.has(v) ? (st.bad && !answer.includes(v) ? "red" : "g4") : h ? "g2" : v === P[0] ? "g1" : d % 2 ? "g1" : "g0"; g.box("n" + v, x, yy, 2 * r, 2 * r, { t: String(v), size: Math.max(11, Math.min(15, r)), bold: h || v === P[0] || st.mi === v, r, c, fill: h || wr.has(v) || st.mi === v || v === P[0] ? (h && st.cu !== v ? "solid" : "tint") : "pane", on: st.cu === v || (st.mi === v && v !== st.cu) || (!st.k && !st.w && v === P[0]) }); } } y = y0 + (L - 1) * dy + r + 8; if (st.mi) note("mi", [`${st.cu} đếm từ phía kia là ${st.mi}`, `${st.cu} from the other side is ${st.mi}`], { size: 13.5, bold: true, c: "g3" }); else if (!st.done) note("mi", ["mũi tên: chiều đánh số của tầng", "arrows: the numbering direction"], { size: 12.5, c: "soft" }); }
    if (st.done) ans(tx ? [tx, tx] : [`${D} nhãn`, `${D} labels`]);
    g.text("floor", 0, y, "");
  },
};
