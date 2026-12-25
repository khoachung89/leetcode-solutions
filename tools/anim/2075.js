const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2075, Decode the Slanted Ciphertext. The text was written along diagonals and read along rows, so put it back into the table and read the diagonals. The table's width is the length over the number of rows. Viewers play, pause, step or scrub, switch language, change speed and try random short messages.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["s ute  ey  n  eoat", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ch   ie   pr", 3] },
    ex1: { name: ["Một hàng", "One row"], input: ["coding", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const R = r(1, 4), L = r(1, 14); let t = ""; for (let i = 0; i < L; i++) t += i && i < L - 1 && r(0, 5) === 0 ? " " : "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]; let C = 0; for (let i = 0; i < L; i++) C = Math.max(C, Math.floor(i / R) + (i % R) + 1); const g = Array.from({ length: R }, () => Array(C).fill(" ")); for (let i = 0; i < L; i++) g[i % R][Math.floor(i / R) + (i % R)] = t[i]; return [g.map((x) => x.join("")).join(""), R];
  },
  code: [
    ["cột = độ dài / rows", "cols = length / rows"],
    ["với đường chéo bắt đầu ở cột s = 0 … cột − 1:", "for the diagonal starting at column s = 0 … cols − 1:"],
    ["    (r, c) = (0, s);     khi còn trong bảng:   ghi ký tự ở  r × cột + c,     r += 1,     c += 1", "    (r, c) = (0, s);     while inside the table:   take the character at  r × cols + c,     r += 1,     c += 1"],
    ["cắt dấu cách ở cuối rồi trả về", "strip the spaces at the end and return"],
  ],

  record([E, R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = Math.floor(E.length / R), T = []; let o = ""; for (let s = 0; s < C; s++) { const c = []; for (let r = 0; r < R && s + r < C; r++) { c.push(r * C + s + r); o += E[r * C + s + r]; } T.push({ s, c, o }); } const answer = o.replace(/ +$/, ""), sm = R <= 5 && C <= 9 && C > 0 && o.length <= 24, q = (t) => "“" + t.replace(/ /g, "␣") + "”", big = answer.length > 24;
    push(0, ["Giải mã chữ viết nghiêng", "Decode the slanted text"], ["Thông điệp được viết <b>chéo xuống</b> vào bảng, chỗ thừa để trống, rồi đọc <b>từng hàng</b> ra. Hãy tìm lại nó.", "The message was written <b>along diagonals</b> of a table, padded with spaces, then read out <b>row by row</b>. Recover it."], { row: true });
    push(0, big || !answer ? ["Đọc lại thông điệp gốc", "Read the original message"] : [`Thông điệp: ${q(answer)}`, `Message: ${q(answer)}`], ["␣ là dấu cách. Thông điệp gốc không kết thúc bằng dấu cách.", "␣ is a space. The original never ends with a space."], { row: true });
    push(1, ["Bỏ hết dấu cách đi?", "Just drop all the spaces?"], / /.test(answer) ? ["Hỏng: dấu cách ở giữa <b>thuộc về thông điệp</b>. Chỉ phần đệm ở cuối mới là thừa.", "Wrong: a space in the middle <b>belongs to the message</b>. Only the padding at the end is extra."] : ["Không được: dấu cách ở giữa có thể <b>thuộc về thông điệp</b>, và thứ tự chữ vẫn sai.", "No: a space in the middle may <b>belong to the message</b>, and the letters are still in the wrong order."], { row: true });
    push(2, ["Bảng rộng bao nhiêu?", "How wide is the table?"], [`${num(E.length)} ký tự chia cho ${num(R)} hàng: <b>${num(C)} cột</b>. Cắt chuỗi thành từng hàng.`, `${numE(E.length)} character${es(E.length)} over ${numE(R)} row${es(R)}: <b>${numE(C)} column${es(C)}</b>. Cut the string into rows.`], { row: true, tb: true, k: 0, lines: [0] });
    if (sm) T.forEach((t, z) => push(2, [`Đường chéo từ cột ${t.s}`, `The diagonal from column ${t.s}`], [`Đọc được ${q(t.c.map((i) => E[i]).join(""))}, nối vào kết quả.`, `It reads ${q(t.c.map((i) => E[i]).join(""))}; append it.`], { tb: true, s: z, k: z + 1, lines: [1, 2] })); else push(2, ["Đọc từng đường chéo", "Read each diagonal"], ["Bắt đầu từ mỗi cột của hàng đầu.", "Start from every column of the top row."], { tb: true, lines: [1, 2] });
    const ex = o.length - answer.length; push(2, ["Cắt dấu cách ở cuối", "Strip the spaces at the end"], ex ? [`Bỏ ${num(ex)} dấu cách đệm.`, `Drop ${numE(ex)} padding space${es(ex)}.`] : ["Lần này không có dấu cách thừa.", "This time there is nothing extra."], { tb: true, k: T.length, cut: true, lines: [3] });
    end(big ? [`Thông điệp dài <b>${num(answer.length)}</b> ký tự.`, `A message of <b>${numE(answer.length)}</b> characters.`] : answer ? [`Thông điệp là <b>${q(answer)}</b>.`, `The message is <b>${q(answer)}</b>.`] : ["Thông điệp rỗng.", "The message is empty."], ["Mỗi ô đọc nhiều nhất một lần: <b>O(n)</b>.", "Each square is read at most once: <b>O(n)</b>."], ["Mô phỏng ngược: dựng lại bảng, và ô (r, c) là ký tự ở <b>r × cột + c</b>.", "Undo the process: square (r, c) is character <b>r × cols + c</b>."], { tb: true, k: T.length, cut: true, lines: [3] });
    return { answer, steps, X: sm ? E : "", R, C, T: sm ? T : [], len: num(answer.length), lenE: numE(answer.length), big, sm, answer };
  },

  draw(st, g, { X, R, C, T, len, lenE, big, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", X === "" && !answer ? ["(chuỗi rỗng, hoặc bảng quá lớn để vẽ)", "(empty string, or a table too large to draw)"] : ["(bảng quá lớn để vẽ)", "(table too large to draw)"]); else { const S = Math.min(34, (W - 20) / C), cx = (c) => W / 2 + (c - (C - 1) / 2) * S, cl = ["g0", "g1", "g3", "g4", "g2"], dg = (i) => (i % C) - Math.floor(i / C), n = X.length; const s1 = Math.min(26, (W - 8) / n), many = n * 14 > W - 8; if (!st.tb) { const per = many ? Math.ceil(n / Math.ceil((n * 20) / (W - 8))) : n, sz = Math.min(28, (W - 8) / per); [...X].forEach((ch, i) => { const rw = Math.floor(i / per), inr = Math.min(per, n - rw * per); g.box("a" + i, W / 2 + ((i % per) - (inr - 1) / 2) * sz, y + 18 + rw * 34, sz - 3, 30, { t: ch === " " ? "␣" : ch, size: Math.min(16, sz - 3), bold: ch !== " ", r: 4, c: "line", fill: "pane", ink: ch === " " ? "soft" : "ink" }); }); y += 34 * Math.ceil(n / per) + 10; } else { [...X].forEach((ch, i) => { const r = Math.floor(i / C), d = dg(i), dn = d >= 0 && d < st.k, cur = st.s === d; g.box("a" + i, cx(i % C), y + S / 2 + 2 + r * S, S - 4, S - 4, { t: ch === " " ? "␣" : ch, size: Math.min(17, S - 12), bold: ch !== " ", r: 5, c: dn ? cl[d % 5] : "line", fill: dn ? (cur ? "solid" : "tint") : "pane", on: cur, ...(dn && cur ? {} : { ink: ch === " " ? "soft" : "ink" }) }); }); y += R * S + 14; const o = T.slice(0, st.k).flatMap((t) => t.c.map((i) => [i, t.s])), tot = T.reduce((a, t) => a + t.c.length, 0), per = Math.max(Math.min(tot, 12), Math.ceil(tot / 2)), sz = Math.min(26, (W - 10) / per); o.forEach(([i, d], z) => { const rw = Math.floor(z / per), x0 = W / 2 - (per * sz) / 2, ch = X[i], ex = st.cut && z >= answer.length; g.box("o" + z, x0 + ((z % per) + 0.5) * sz, y + 15 + rw * 33, sz - 3, 28, { t: ch === " " ? "␣" : ch, size: Math.min(15.5, sz - 5), bold: ch !== " ", r: 4, c: ex ? "red" : cl[d % 5], fill: ex ? "none" : "tint", dash: ex, on: st.s === d, ink: ex ? "red" : ch === " " ? "soft" : "ink" }); }); y += 33 * Math.ceil(tot / per) + 6; } }
    if (st.done) ans(!answer ? ["rỗng", "empty"] : big || answer.length > 20 ? [`${len} ký tự`, `${lenE} characters`] : answer);
    g.text("floor", 0, y, "");
  },
};
