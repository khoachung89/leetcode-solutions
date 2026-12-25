const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2645, Minimum Additions to Make Valid String. Count blocks instead of insertions. A letter joins the current abc block only if it comes later in the alphabet than the one before; otherwise a new block opens. Empty places in the blocks are the insertions. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcacbab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaa"] },
    ex1: { name: ["Đã đúng sẵn", "Already valid"], input: ["abcabc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["khối = 1", "blocks = 1"],
    ["với i từ 1 đến n − 1:", "for i from 1 to n − 1:"],
    ["    s[i] ≤ s[i − 1]:   khối += 1          (phải mở khối mới)", "    s[i] ≤ s[i − 1]:   blocks += 1          (a new block must open)"],
    ["trả về 3 × khối − n", "return 3 × blocks − n"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, bl = [0]; let k = 1; for (let i = 1; i < n; i++) { if (s[i] <= s[i - 1]) k++; bl.push(k - 1); } const answer = 3 * k - n;
    push(0, ["Chèn chữ để thành abcabc…", "Insert letters to get abcabc…"], ["Chuỗi cuối phải là <b>abc</b> lặp lại. Chèn <b>ít chữ nhất</b>, không được xoá hay đổi chỗ.", "The result must be <b>abc</b> repeated. Insert <b>as few letters</b> as possible; no deleting or moving."], {});
    push(0, [`Cần chèn ${num(answer)} chữ`, `Insert ${numE(answer)} letter${es(answer)}`], ["Ô đứt nét là chữ được chèn thêm.", "Dashed cells are the inserted letters."], { k: n, fin: true });
    push(1, ["Thử chèn vào mọi chỗ?", "Try inserting everywhere?"], ["Mỗi khe có nhiều cách chèn, rất nhiều tổ hợp. Hãy <b>đổi câu hỏi</b>.", "Every gap has several options, giving many combinations. <b>Change the question</b>."], {});
    push(2, ["Đếm số khối abc", "Count the abc blocks"], ["Có k khối thì chuỗi cuối dài <b>3k</b>, phải chèn <b>3k − n</b> chữ. Vậy cần ít khối nhất.", "With k blocks the result has length <b>3k</b>, so <b>3k − n</b> insertions. We want the fewest blocks."], { k: 1, lines: [0] });
    if (sm) for (let i = 1; i < n; i++) { const nw = bl[i] !== bl[i - 1]; push(2, nw ? [`${s[i]} sau ${s[i - 1]}: mở khối ${bl[i] + 1}`, `${s[i]} after ${s[i - 1]}: open block ${bl[i] + 1}`] : [`${s[i]} sau ${s[i - 1]}: cùng khối`, `${s[i]} after ${s[i - 1]}: same block`], nw ? [`Trong một khối, chữ phải <b>tăng dần</b>. ${s[i]} không đứng sau ${s[i - 1]} được.`, `Letters in a block must <b>go up</b>. ${s[i]} cannot follow ${s[i - 1]}.`] : ["Chữ lớn hơn nên <b>nhét vừa</b> khối hiện tại.", "It is a later letter, so it <b>fits</b> the current block."], { k: i + 1, cur: i, nw, lines: nw ? [1, 2] : [1] }); } else push(2, ["Đi qua từng chữ", "Go through the letters"], [`Được <b>${k}</b> khối.`, `This gives <b>${k}</b> block${es(k)}.`], { lines: [1, 2] });
    push(2, ["Đếm ô còn trống", "Count the empty places"], [`${k} khối có ${3 * k} chỗ, đã có ${n} chữ. Thiếu <b>${answer}</b>.`, `${k} block${es(k)}, ${3 * k} places, ${n} letter${es(n)} already there. <b>${answer}</b> missing.`], { k: n, fin: true, lines: [3] });
    end([`Ít nhất: <b>${num(answer)}</b> chữ.`, `Fewest: <b>${numE(answer)}</b> letter${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Khó đếm thứ thêm vào? Đếm <b>kết quả cuối</b> dài bao nhiêu.", "Hard to count what is added? Count how long <b>the final result</b> is."], { k: n, fin: true, lines: [3] });
    return { answer, steps, s, n, sm, bl, N0: k, answer };
  },

  draw(st, g, { s, n, sm, bl, N0, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const k = st.k || 0, kd = ["g0", "g3", "g4"], top = y, C = cells("a", [...s], (_, i) => (i < k ? (i === st.cur ? (st.nw ? "g1!" : "g2!") : kd[bl[i] % 3]) : st.k ? "-" : ""), { max: 40, idx: false }); for (let i = 1; i < k; i++) if (bl[i] !== bl[i - 1]) { const x = (C.X(i) + C.X(i - 1)) / 2; g.line("x" + i, x, top - 4, x, top + C.h + 4, { c: "red", w: 2.6 }); } y += 6; if (st.k) { const nb = bl[k - 1] + 1, R = Array.from({ length: nb }, (_, b) => [..."abc"].map((c) => { const i = [...s].findIndex((v, q) => q < k && bl[q] === b && v === c); return i >= 0 ? { c, i } : st.fin ? { c, i: -1 } : { c: "", i: -1 }; })); table("t", R.map((q) => q.map((v) => v.c)), (v, i, j) => { const z = R[i][j]; return z.i < 0 ? (st.fin ? "g1~" : "~") : z.i === st.cur ? (st.nw ? "g1!" : "g2!") : kd[i % 3]; }, { side: R.map((_, i) => g.t([`khối ${i + 1}`, `block ${i + 1}`])), sw: 54, max: 40, h: n > 7 ? 23 : 28, size: 14 }); } }
    if (st.done) ans([`chèn ${answer}`, `insert ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
