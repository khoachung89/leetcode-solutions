const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2831, Find the Longest Equal Subarray. Fix the value that survives and list its positions. A window over that list costs the numbers in between that are not this value; when the cost passes k, drop the leftmost copy. Every value gets its own window. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with few different values and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 3, 2, 3, 1, 3, 1, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 2, 3, 1, 3], 3] },
    ex1: { name: ["Không được xóa số nào", "No deletions allowed"], input: [[1, 1, 2, 1, 1, 1], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 9); return [arr(n, () => r(1, 3)), r(0, 3)];
  },
  code: [
    ["chỗ[v] = các vị trí của giá trị v", "pos[v] = the positions of value v"],
    ["với mỗi giá trị v,     trái = 0:", "for each value v,     left = 0:"],
    ["    với phải = 0, 1, …:          (thêm một bản sao)", "    for right = 0, 1, …:          (add one copy)"],
    ["        cần xóa = chỗ[phải] − chỗ[trái] − (phải − trái)", "        delete = pos[right] − pos[left] − (right − left)"],
    ["        chừng nào cần xóa > k:   trái += 1", "        while delete > k:   left += 1"],
    ["        tốt = max(tốt,   phải − trái + 1)", "        best = max(best,   right − left + 1)"],
    ["trả về tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, H = new Map(), T = []; A.forEach((v, i) => { if (!H.has(v)) H.set(v, []); H.get(v).push(i); }); let answer = 0, W1 = null; for (const [v, p] of [...H].sort((a, b) => b[1].length - a[1].length || a[0] - b[0])) { let l = 0; for (let q = 0; q < p.length; q++) { const o = l; while (p[q] - p[l] - (q - l) > k) l++; const c = q - l + 1, up = c > answer; if (up) { answer = c; W1 = [v, p[l], p[q]]; } if (sm) T.push({ v, a: p[l], z: p[q], c, x: p[q] - p[l] - (q - l), up, dr: l - o, b: answer }); } }
    push(0, [`Xóa tối đa ${num(k)} số`, `Delete at most ${numE(k)} number${es(k)}`], ["Sau đó tìm đoạn liên tiếp <b>dài nhất gồm toàn số bằng nhau</b>.", "Then find the <b>longest run of equal numbers</b>."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [`Đoạn gồm toàn số <b>${num(W1[0])}</b>.`, `A run of <b>${numE(W1[0])}</b>s.`], { W1 });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["Có khoảng n² đoạn, lại còn phải đếm: <b>quá chậm</b>.", "About n² stretches, each to be counted: <b>too slow</b>."], {});
    push(2, ["Chọn trước giá trị được giữ", "Choose the surviving value first"], ["Đoạn bắt đầu và kết thúc bằng giá trị đó. Mọi số <b>khác nằm giữa</b> đều phải xóa.", "The stretch begins and ends with that value. All <b>others in between</b> must go."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`Giá trị ${t.v}: giữ ${t.c}, xóa ${t.x}`, `Value ${t.v}: keep ${t.c}, delete ${t.x}`], [(t.dr ? `Vượt quá ${k} lần xóa nên <b>bỏ ${t.dr}</b> bản sao bên trái. ` : "") + (t.up ? `Dài <b>${t.c}</b>, tốt nhất đến giờ.` : `Không hơn ${t.b}.`), (t.dr ? `Over ${k} deletion${es(k)}, so <b>drop ${t.dr}</b> cop${t.dr === 1 ? "y" : "ies"} on the left. ` : "") + (t.up ? `Length <b>${t.c}</b>, the best so far.` : `No better than ${t.b}.`)], { ...t, on: true, lines: t.dr ? [2, 3, 4, 5] : [2, 3, 5] })); if (!sm) push(2, ["Trượt cửa sổ trên từng danh sách", "Slide over each list"], ["Mỗi vị trí thuộc đúng một danh sách.", "Each position is in exactly one list."], { lines: [2, 3, 4, 5] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi vị trí vào ra cửa sổ một lần: <b>O(n)</b>.", "Each position enters and leaves once: <b>O(n)</b>."], ["Đoạn chỉ gồm một giá trị? Trượt trên <b>danh sách vị trí</b> của giá trị đó.", "A run of a single value? Slide over <b>that value's positions</b>."], { W1, lines: [6] });
    return { answer, steps, A, k, sm, V: [...H.keys()].sort((a, b) => a - b), out: num(answer), outE: numE(answer), kv: num(k), kE: numE(k) };
  },

  draw(st, g, { A, k, sm, V, out, outE, kv, kE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const X = st.on ? [st.v, st.a, st.z] : st.W1, col = (v) => "g" + ([0, 1, 3, 4, 2][V.indexOf(v) % 5]), C = cells("a", A, (v, i) => (!X ? col(v) : i >= X[1] && i <= X[2] ? (v === X[0] ? (st.on ? col(v) + "!" : "g2!") : "red~") : v === X[0] && st.on ? col(v) : "-"), { max: 44 }); if (X) g.line("w", C.X(X[1]) - C.c / 2 + 3, y + 2, C.X(X[2]) + C.c / 2 - 3, y + 2, { c: st.on ? col(X[0]) : "g2", w: 3.2 }); y += 10; }
    chips("z", [[`xóa ≤ ${kv}`, `delete ≤ ${kE}`], ...(st.on ? [[`giữ: ${st.c}`, `keep: ${st.c}`], [`xóa: ${st.x}`, `delete: ${st.x}`], [`tốt: ${st.b}`, `best: ${st.b}`]] : [])], (_, i) => ["soft", "", "red", st.up ? "g2!" : "g2"][i], { size: 13 });
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
