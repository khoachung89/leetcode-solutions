const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2018, Check if Word Can Be Placed In Crossword. The word must fill a whole slot between blocked squares or edges. So cut every row and column at the blocks, keep slots of exactly the word's length, and compare with the word and its reverse. Viewers play, pause, step or scrub, switch language, change speed and try random small crosswords.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[" ", " ", "#", "t", " "], ["c", " ", " ", " ", "#"], ["#", "e", "#", " ", " "], [" ", "t", " ", "#", " "]], "tea"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["#", " ", "#"], [" ", " ", "#"], ["#", "c", " "]], "abc"] },
    ex1: { name: ["Không đặt được", "It does not fit"], input: [[[" ", "#", "a"], [" ", "#", "c"], [" ", "#", "a"]], "ac"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const m = r(2, 4), n = r(2, 5), L = r(2, Math.min(3, Math.max(m, n))), w = arr(L, () => "abc"[r(0, 2)]).join(""); return [arr(m, () => arr(n, () => { const z = r(0, 9); return z < 3 ? "#" : z < 8 ? " " : "abc"[r(0, 2)]; })), w];
  },
  code: [
    ["các dãy = mọi hàng và mọi cột", "lines = all rows and all columns"],
    ["cắt mỗi dãy tại các ô #          được các khe", "cut every line at the # squares          to get slots"],
    ["với mỗi khe dài đúng bằng từ:", "for each slot exactly as long as the word:"],
    ["    mỗi ô trống hoặc trùng chữ với từ,   hay với từ viết ngược:     trả về đúng", "    if every square is empty or matches the word,   or the word reversed:     return true"],
    ["trả về sai", "return false"],
  ],

  record([B, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = B.length, n = B[0].length, L = w.length, rw = [...w].reverse().join(""), Sl = []; const add = (ln) => { let c = []; ln.concat([null]).forEach((q) => { if (q === null || B[q[0]][q[1]] === "#") { if (c.length) Sl.push(c); c = []; } else c.push(q); }); }; for (let i = 0; i < m; i++) add(Array.from({ length: n }, (_, j) => [i, j])); const nr = Sl.length; for (let j = 0; j < n; j++) add(Array.from({ length: m }, (_, i) => [i, j])); const fit = (s, x) => s.map(([i, j], z) => B[i][j] === " " || B[i][j] === x[z]), C = Sl.map((s, id) => ({ s, id, col: id >= nr })).filter((e) => e.s.length === L); let hit = null; const tr = []; for (const e of C) { const a = fit(e.s, w), b = fit(e.s, rw); if (a.every(Boolean)) { hit = { ...e, x: w, ok: a }; tr.push(hit); break; } if (b.every(Boolean)) { hit = { ...e, x: rw, ok: b, rev: true }; tr.push(hit); break; } tr.push({ ...e, x: w, ok: a, bad: true }); } const answer = !!hit, sm = m <= 6 && n <= 8 && L <= 8, lg = Sl.find((s) => s.length > L);
    push(0, [`Đặt từ “${L <= 12 ? w : w.slice(0, 9) + "…"}” vào ô chữ`, `Place “${L <= 12 ? w : w.slice(0, 9) + "…"}” in the crossword`], ["Đặt ngang hoặc dọc, xuôi hoặc ngược. Từ phải <b>lấp kín một khe</b>: hai đầu là ô chặn hay mép bảng, chữ có sẵn phải khớp.", "Across or down, forwards or backwards. It must <b>fill a whole slot</b>: blocks or edges at both ends, and given letters must match."], {});
    push(0, answer ? ["Đặt được", "It fits"] : ["Không đặt được", "It does not fit"], [answer ? "Khe tô đậm." : "Không khe nào hợp.", answer ? "In the marked slot." : "No slot suits it."], answer ? { cur: hit } : {});
    push(1, ["Thử từ mọi ô, theo bốn hướng?", "Try every square in four directions?"], lg ? ["Làm được nhưng dễ quên hai đầu: đặt vào khe <b>dài hơn từ</b> (tô đỏ) là <b>không hợp lệ</b>.", "It works, but the ends are easily forgotten: a slot <b>longer than the word</b> (red) is <b>not allowed</b>."] : ["Làm được nhưng dễ quên điều kiện hai đầu: từ không được nằm lửng trong khe <b>dài hơn</b>.", "It works, but the ends are easily forgotten: the word may not sit inside a <b>longer</b> slot."], lg ? { long: lg } : {});
    push(2, ["Cắt hàng và cột thành khe", "Cut rows and columns into slots"], [`Có ${num(Sl.length)} khe, chỉ ${num(C.length)} khe dài đúng ${num(L)}. Đọc ngược thì so với <b>từ viết ngược</b>.`, `${numE(Sl.length)} slot${es(Sl.length)}, only ${numE(C.length)} of length ${numE(L)}. Backwards means comparing with <b>the word reversed</b>.`], { all: true, lines: [0, 1, 2] });
    if (sm) tr.slice(0, 14).forEach((e) => { const [i, j] = e.s[0], wh = e.col ? [`Cột ${j}, từ hàng ${i}`, `Column ${j}, from row ${i}`] : [`Hàng ${i}, từ cột ${j}`, `Row ${i}, from column ${j}`]; push(2, e.bad ? [wh[0] + ": không khớp", wh[1] + ": no match"] : [wh[0] + ": khớp", wh[1] + ": a match"], e.bad ? [`Cả “${w}” lẫn “${rw}” đều vướng chữ có sẵn.`, `Both “${w}” and “${rw}” clash with a given letter.`] : e.rev ? [`Viết ngược “${rw}” thì mọi chữ đều hợp.`, `Reversed, “${rw}”, every letter agrees.`] : ["Ô trống thì điền, chữ có sẵn thì trùng.", "Empty squares get filled, given letters agree."], { cur: e, lines: [2, 3] }); }); else push(2, ["So từng khe đúng độ dài", "Compare the slots of the right length"], ["Mỗi ô được xem tối đa vài lần.", "Each square is looked at a few times."], { lines: [2, 3] }); if (!C.length) push(2, [`Không khe nào dài ${num(L)}`, `No slot has length ${numE(L)}`], ["Vậy không đặt được.", "So it cannot be placed."], { lines: [4] });
    end(answer ? ["Đặt được: <b>true</b>.", "It fits: <b>true</b>."] : ["Không đặt được: <b>false</b>.", "It does not fit: <b>false</b>."], ["Mỗi ô thuộc một hàng và một cột: <b>O(m × n)</b>.", "Each square lies in one row and one column: <b>O(m × n)</b>."], ["Điều kiện hai đầu rắc rối? <b>Cắt sẵn thành khe</b> rồi so cả khe.", "Awkward end conditions? <b>Cut into slots first</b>, then compare whole slots."], { cur: hit, lines: [answer ? 3 : 4] });
    return { answer, steps, B: sm ? B : [], w, rw, L, C: sm ? C.map((e) => e.s) : [], sm, answer };
  },

  draw(st, g, { B, w, rw, L, C, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(bảng quá lớn để vẽ)", "(board too large to draw)"]); else { const m = B.length, n = B[0].length, s = Math.min(44, (W - 12) / n, 230 / m), X = (j) => W / 2 + (j - (n - 1) / 2) * s, y0 = y + 6, Y = (i) => y0 + (i + 0.5) * s, e = st.cur; B.forEach((row, i) => row.forEach((c, j) => { const k = e ? e.s.findIndex((q) => q[0] === i && q[1] === j) : -1, lo = st.long && st.long.some((q) => q[0] === i && q[1] === j), inC = st.all && C.some((q) => q.some((p) => p[0] === i && p[1] === j)); if (c === "#") { g.box(`b${i}_${j}`, X(j), Y(i), s - 3, s - 3, { t: "", r: 4, c: "soft", fill: "solid" }); return; } const ok = k >= 0 && e.ok[k], t = c !== " " ? c : k >= 0 && !e.bad ? e.x[k] : ""; g.box(`b${i}_${j}`, X(j), Y(i), s - 3, s - 3, { t, size: Math.min(19, s - 14), bold: true, r: 4, c: k >= 0 ? (e.bad ? (ok ? "g1" : "red") : "g2") : lo ? "red" : inC ? "g0" : "line", fill: k >= 0 ? (c !== " " && !ok && e.bad ? "solid" : "tint") : lo || inC ? "tint" : "pane", on: k >= 0 }); })); y = y0 + m * s + 14; const u = Math.min(34, (W - 90) / L); [["từ", "word", w], ["ngược", "reverse", rw]].forEach(([a, b, x], z) => { if (z && !(st.part === 2 || st.part === 3)) return; const x0 = W / 2 - (L * u) / 2 + 24, hot = e && !e.bad && (e.rev ? z === 1 : z === 0) && w !== rw; g.text("w" + z, x0 - 30, y + 14, [a, b], { size: 12.5, c: "soft" }); [...x].forEach((c, i) => g.box(`w${z}_${i}`, x0 + (i + 0.5) * u, y + 14, u - 4, 27, { t: c, size: 15, bold: true, r: 5, c: hot ? "g2" : "g0", fill: "tint", on: !!hot })); y += 33; }); y += 2; }
    if (st.done) ans(answer ? ["đặt được", "it fits"] : ["không đặt được", "it does not fit"]);
    g.text("floor", 0, y, "");
  },
};
