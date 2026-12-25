const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3163, String Compression III. Two pointers cut the word into runs of one letter, never longer than nine, and each run becomes a digit and the letter. A long run is simply cut again. Viewers play, pause, step or scrub, switch language, change speed and try random short words with some long runs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaaaaaaaaaaabbbcaa"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aaaaaaaaaaaaaabb"] },
    ex1: { name: ["Chữ nào cũng khác nhau", "All letters different"], input: ["abcde"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    let w = "", l = ""; const m = r(2, 5); for (let i = 0; i < m; i++) { let c = "abcd"[r(0, 3)]; if (c === l) c = "e"; l = c; w += c.repeat(r(0, 3) ? r(1, 4) : r(9, 12)); } return [w.slice(0, 27)];
  },
  code: [
    ["i = 0,     kết quả = rỗng", "i = 0,     result = empty"],
    ["khi i chưa tới cuối chuỗi:", "while i is before the end:"],
    ["    j = i,     tiến j   khi còn cùng chữ   và   chưa đủ 9 chữ", "    j = i,     advance j   while the letter is the same   and   there are fewer than 9"],
    ["    ghi thêm số lượng (j − i) rồi tới chữ đó", "    append the count (j − i), then the letter"],
    ["    i = j", "    i = j"],
    ["trả về kết quả", "return result"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 30, P = [], T = []; for (let i = 0; i < n; ) { let j = i; while (j < n && j - i < 9 && s[j] === s[i]) j++; P.push(`${j - i}${s[i]}`); if (sm) T.push({ i, j, c: s[i], cut: j - i === 9 && s[j] === s[i], P: [...P] }); i = j; } const answer = P.join("");
    push(0, ["Nén mỗi loạt chữ giống nhau", "Compress each run of equal letters"], ["Ghi <b>số lượng</b> rồi tới <b>chữ cái</b>. Mỗi lần lấy tối đa <b>9</b> chữ.", "Write <b>how many</b>, then <b>the letter</b>. Take at most <b>9</b> letters at a time."], {});
    push(0, sm ? [`Kết quả: ${answer}`, `Result: ${answer}`] : [`Còn ${num(answer.length)} ký tự`, `${numE(answer.length)} characters`], ["Mỗi loạt thành một số và một chữ.", "Each run becomes a digit and a letter."], { all: true });
    push(1, ["Quên giới hạn 9 chữ?", "Forget the limit of 9?"], ["12 chữ a sẽ thành <b>“12a”</b>: sai. Phải là <b>“9a3a”</b>.", "12 letters a would give <b>“12a”</b>: wrong. It must be <b>“9a3a”</b>."], {});
    push(2, ["Hai con trỏ ôm một loạt", "Two pointers hold a run"], ["i đứng ở <b>đầu loạt</b>, j chạy tới khi <b>đổi chữ</b> hoặc <b>đủ 9</b>.", "i stays at <b>the start</b>, j runs until the <b>letter changes</b> or <b>9 are taken</b>."], { P: [], i: 0, j: 0, lines: [0] });
    T.forEach((t) => push(2, [`Lấy ${num(t.j - t.i)} chữ ${t.c}: ghi ${t.j - t.i}${t.c}`, `Take ${numE(t.j - t.i)} × ${t.c}: write ${t.j - t.i}${t.c}`], t.cut ? ["Đủ 9 thì dừng, dù chữ sau <b>vẫn giống</b>. Phần còn lại là loạt mới.", "Stop at 9 even though the next letter <b>is the same</b>. The rest is a new run."] : t.j === n ? ["Đã <b>tới cuối chuỗi</b>.", "This <b>reaches the end</b>."] : [`Chữ sau là ${s[t.j]}, <b>khác rồi</b>.`, `The next letter is ${s[t.j]}, <b>a different one</b>.`], { ...t, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Lần lượt từng loạt", "Run after run"], ["Mỗi chữ được xem một lần.", "Each letter is seen once."], { lines: [1, 2, 3, 4] });
    end(sm ? [`Kết quả là <b>${answer}</b>.`, `The result is <b>${answer}</b>.`] : [`Kết quả dài <b>${num(answer.length)}</b>.`, `The result has length <b>${numE(answer.length)}</b>.`], ["Mỗi chữ được xem một lần: <b>O(n)</b>.", "Each letter is seen once: <b>O(n)</b>."], ["Gom các mảnh vào danh sách rồi ghép một lần, <b>đừng nối chuỗi trong vòng lặp</b>.", "Collect the pieces and join once; <b>do not glue strings inside the loop</b>."], { all: true, P: sm ? [...P] : [], lines: [5] });
    return { answer, steps, s, n, sm, runs: T.map((t) => [t.i, t.j]), shown: sm ? answer : "", len: num(answer.length), lenE: numE(answer.length) };
  },

  draw(st, g, { s, n, sm, runs, shown, len, lenE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const co = ["g0", "g1", "g3", "g4"], ru = (k) => runs.findIndex(([a, b]) => k >= a && k < b), rows = []; for (let a = 0; a < n; a += 10) rows.push(Array.from({ length: n > 10 ? 10 : n }, (_, q) => (a + q < n ? s[a + q] : null))); const w = n > 10 ? 10 : n; table("s", rows, (c, i, j) => { const k = i * w + j; return st.all ? co[ru(k) % 4] : st.P ? (k >= st.i && k < st.j ? co[ru(k) % 4] + "!" : k < st.i ? co[ru(k) % 4] + "-" : "") : ""; }, { max: 40, h: 32 }); if (st.P && st.P.length) { y += 4; note("rn", ["đã ghi:", "written so far:"], { size: 13 }); chips("p", st.P, (_, i) => co[i % 4] + (!st.done && i === st.P.length - 1 ? "!" : ""), { size: 16, min: 36 }); } }
    if (st.done) ans(sm ? [shown, shown] : [`dài ${len}`, `length ${lenE}`]);
    g.text("floor", 0, y, "");
  },
};
