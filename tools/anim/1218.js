const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1218, Longest Arithmetic Subsequence of Given Difference. The number before x in the chosen row can only be x − d. So ask a table how long the best row ending with that value is, and add one. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and steps.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 5, 2, 3, 4, 5, 7], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 5, 7, 8, 5, 3, 4, 2, 1], -2] },
    ex1: { name: ["Chỉ một số", "Just one number"], input: [[1, 3, 5, 7], 1] },
    ex2: { name: ["Bước bằng 0", "Step zero"], input: [[4, 2, 4, 4], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 10), () => r(-3, 9)), r(-3, 3)];
  },
  code: [
    ["bảng: giá trị → độ dài dãy tốt nhất kết thúc bằng giá trị đó", "table: value → length of the best row ending with it"],
    ["với từng số x:", "for each number x:"],
    ["    dài = bảng[x − d] + 1          (chưa có thì tính là 0)", "    length = table[x − d] + 1          (0 if missing)"],
    ["    bảng[x] = dài", "    table[x] = length"],
    ["    kết quả = lớn nhất(kết quả, dài)", "    answer = max(answer, length)"],
  ],

  record([A, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = new Map(), L = [], P = [], at = new Map(), T = [], S = (v) => String(v).replace("-", "−"); let answer = 0, be = 0; A.forEach((x, i) => { const p = x - d, k = (M.get(p) || 0) + 1; P.push(M.has(p) ? at.get(p) : -1); M.set(x, k); at.set(x, i); L.push(k); if (k > answer) { answer = k; be = i; } if (i < 12) T.push({ i, x, p, k, a: answer, tb: [...M.entries()] }); }); const ch = []; for (let q = be; q >= 0; q = P[q]) ch.unshift(q); const sm = n <= 11 && A.every((v) => Math.abs(v) < 1000), sg = d < 0 ? `giảm ${num(-d)}` : `tăng ${num(d)}`, sgE = d < 0 ? `${numE(-d)} smaller` : `${numE(d)} larger`, tx = ch.length <= 8 ? ch.map((q) => S(A[q])).join(", ") : "";
    push(0, d ? [`Dãy con, mỗi bước ${sg}`, `A subsequence, each ${sgE}`] : ["Dãy con gồm các số bằng nhau", "A subsequence of equal numbers"], ["Giữ nguyên thứ tự, <b>được bỏ qua</b> số. Số sau trừ số ngay trước phải đúng bằng d. Dài nhất bao nhiêu?", "Order is kept and numbers <b>may be skipped</b>. Each number minus the one before must be exactly d. How long can it be?"], { k: 0 });
    push(0, [`Dài nhất ${num(answer)}`, `The longest has ${numE(answer)}`], [tx ? `<b>${tx}</b>.` : "Xem hình.", tx ? `<b>${tx}</b>.` : "See the picture."], { k: 0, ch: sm ? ch : [] });
    push(1, ["Với mỗi số, dò mọi số đứng trước?", "For each number, scan all earlier ones?"], [`${num((n * (n - 1)) / 2)} cặp ở đây, <b>5 tỉ</b> cặp với 100.000 số. Mà phần lớn đều vô ích.`, `${numE((n * (n - 1)) / 2)} pair${es((n * (n - 1)) / 2)} here, <b>5 billion</b> with 100,000 numbers. Most of them useless.`], { k: 0 });
    push(2, ["Số đứng ngay trước x chỉ có thể là x − d", "Right before x there can only be x − d"], ["Không có lựa chọn nào khác. Nên chỉ cần hỏi bảng: dãy dài nhất <b>kết thúc bằng x − d</b> dài bao nhiêu?", "There is no other choice. So just ask the table: how long is the best row <b>ending with x − d</b>?"], { k: 0, tb: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, t.k > 1 ? [`${S(t.x)}: nối sau ${S(t.p)}, dài ${t.k}`, `${S(t.x)}: goes after ${S(t.p)}, length ${t.k}`] : [`${S(t.x)}: chưa gặp ${S(t.p)}, dài 1`, `${S(t.x)}: no ${S(t.p)} yet, length 1`], [`Ghi bảng[${S(t.x)}] = <b>${t.k}</b>. Dài nhất: ${t.a}.`, `Write table[${S(t.x)}] = <b>${t.k}</b>. Longest: ${t.a}.`], { k: t.i + 1, i: t.i, tb: t.tb, q: t.x, w: t.k > 1 ? t.p : null, lines: [1, 2, 3, 4] })); else push(2, ["Mỗi số một lần tra, một lần ghi", "One lookup and one write per number"], [`Bảng cuối có ${num(M.size)} giá trị.`, `The table ends with ${numE(M.size)} value${es(M.size)}.`], { k: n, tb: [], lines: [1, 2, 3, 4] });
    end([tx ? `Dài <b>${num(answer)}</b>: ${tx}.` : `Dài <b>${num(answer)}</b>.`, tx ? `Length <b>${numE(answer)}</b>: ${tx}.` : `Length <b>${numE(answer)}</b>.`], ["Mỗi số vài thao tác trên bảng băm: <b>O(n)</b>.", "A few hash table steps per number: <b>O(n)</b>."], ["Phần tử trước bị <b>xác định hoàn toàn</b>? Đừng dò, hãy lưu kết quả <b>theo giá trị</b>.", "Is the previous element <b>fully determined</b>? Do not scan; store results <b>by value</b>."], { k: n, ch: sm ? ch : [] });
    return { answer, steps, A: sm ? A : [], L, P, d, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, L, P, d, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(the array is too long to draw)"]); else { const S = (v) => String(v).replace("-", "−"), u = Math.min(46, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 72, ch = st.ch; for (let i = 0; i < n; i++) if (P[i] >= 0 && (ch ? ch.includes(i) : i < st.k)) { const hot = ch ? true : st.i === i; g.line("a" + i, X(P[i]), y0 - 18, X(i), y0 - 18, { c: ch ? "g2" : hot ? "g1" : "line", w: hot ? 3.2 : 1.8, arrow: true, bend: Math.min(46, 14 + (i - P[i]) * 7) }); } A.forEach((v, i) => { const on = ch ? ch.includes(i) : st.i === i; g.box("c" + i, X(i), y0, u - 5, 32, { t: S(v), size: 16, bold: on, r: 7, c: ch && on ? "g2" : on ? "g1" : "g0", fill: ch && !on ? "pane" : "tint", on }); g.text("l" + i, X(i), y0 + 28, i < st.k ? String(L[i]) : "·", { size: 14, bold: true, c: i < st.k ? "g3" : "line" }); }); y = y0 + 44; g.text("ll", W / 2, y + 2, ["số tím: độ dài dãy kết thúc ở đây", "purple: length of the row ending here"], { size: 12.5, c: "soft" }); y += 18; if (st.tb && !st.done) chips("tb", st.tb.length ? st.tb.map(([a, b]) => S(a) + " → " + b) : [g.t(["bảng rỗng", "empty table"])], (v, i) => (!st.tb.length ? "line" : st.tb[i][0] === st.q ? "g2!" : st.w != null && st.tb[i][0] === st.w ? "g1!" : "g3"), { size: 13.5, h: 26 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
