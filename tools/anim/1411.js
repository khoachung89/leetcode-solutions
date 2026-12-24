const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1411, Number of Ways to Paint N x 3 Grid. Every row has one of two shapes, and two counters move down the grid row by row. Viewers play, pause, step or scrub, switch language, change speed and try random sizes. It reads like a state-compression dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [4] },
    one: { name: ["Một hàng", "One row"], input: [1] },
    seven: { name: ["7 hàng", "7 rows"], input: [7] },
  },
  random() { return [2 + Math.floor(Math.random() * 6)]; },
  code: [
    ["aba, abc = 6, 6            # hàng đầu tiên", "aba, abc = 6, 6            # the first row"],
    ["for _ in range(n - 1):     # thêm từng hàng", "for _ in range(n - 1):     # one more row"],
    "    aba, abc = 3*aba + 2*abc, 2*aba + 2*abc",
    "return (aba + abc) % (10**9 + 7)",
  ],

  record([n]) {
    const M = 1000000007, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), num = (x) => String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0");
    const rows = []; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 3; c++) if (a !== b && b !== c) rows.push([a, b, c]); const A = rows.filter((r) => r[0] === r[2]), B = rows.filter((r) => r[0] !== r[2]), after = (r) => rows.filter((q) => q.every((x, i) => x !== r[i])), nx = (r) => [after(r).filter((q) => q[0] === q[2]), after(r).filter((q) => q[0] !== q[2])];
    for (const [set, x, y] of [[A, 3, 2], [B, 2, 2]]) for (const r of set) { const [p, q] = nx(r); if (p.length !== x || q.length !== y) throw new Error("the rows that can follow do not match the formula"); }
    let a = 6, b = 6; const log = [[a, b]]; for (let i = 1; i < n; i++) { [a, b] = [(3 * a + 2 * b) % M, (2 * a + 2 * b) % M]; if (n <= 7) log.push([a, b]); } const ans = (a + b) % M;
    if (n <= 300) { let c = rows.map(() => 1); for (let i = 1; i < n; i++) c = rows.map((r) => rows.reduce((s, q, j) => (q.every((x, k) => x !== r[k]) ? (s + c[j]) % M : s), 0)); const z = c.reduce((s, x) => (s + x) % M, 0); if (z !== ans) throw new Error(`following all 12 rows gives ${z}, not ${ans}`); }
    const small = n <= 7, ex = [rows[0]]; for (let i = 1; i < Math.min(n, 5); i++) { const f = after(ex[i - 1]); ex.push(f[(i * 2 + 1) % f.length]); }

    push(0, ["Tô lưới ba màu", "Paint with three colours"], [`Lưới có ${n} hàng, mỗi hàng 3 ô. Tô bằng ba màu sao cho <b>hai ô chung cạnh khác màu</b>. Có bao nhiêu cách?`, `A grid has ${n} ${n === 1 ? "row" : "rows"} of 3 cells. Paint it with three colours so that <b>cells sharing an edge differ</b>. How many ways are there?`], { show: "grid", rows: ex });
    push(1, ["Thử mọi cách tô?", "Try every painting?"], [`Mỗi hàng thêm vào làm số cách tô tăng <b>27 lần</b>${n <= 7 ? `: ở đây là ${num(27 ** n)} cách` : ""}. Với 5000 hàng thì <b>không thể</b>.`, `Each extra row makes <b>27 times</b> more paintings${n <= 7 ? `: ${num(27 ** n)} here` : ""}. With 5000 rows that is <b>impossible</b>.`], { show: "grid", rows: ex });
    push(2, ["Một hàng chỉ có hai dáng", "A row has only two shapes"], ["Có 12 cách tô một hàng: <b>6 cách ABA</b> (hai đầu cùng màu) và <b>6 cách ABC</b> (ba màu khác nhau).", "One row can be painted in 12 ways: <b>6 are ABA</b> (both ends alike) and <b>6 are ABC</b> (all different)."], { show: "shapes", L: A, R: B, lines: [0] });
    [[A, ["ABA", 3, 2]], [B, ["ABC", 2, 2]]].forEach(([s, [w, x, y]]) => { const [p, q] = nx(s[0]); push(2, [`Dưới một hàng ${w}`, `Below an ${w} row`], [`Mỗi ô phải khác ô ngay trên nó. Còn <b>${x} cách ABA</b> và <b>${y} cách ABC</b>, hàng ${w} nào cũng vậy.`, `Each cell must differ from the one above. That leaves <b>${x} ABA</b> and <b>${y} ABC</b> rows, whichever ${w} row it is.`], { show: "next", top: s[0], L: p, R: q, lines: [2] }); });
    if (small) for (let i = 0; i < n; i++) { const [p, q] = log[i], [pp, qq] = log[i - 1] || []; push(2, [`Hàng ${i + 1}`, `Row ${i + 1}`], i ? [`Gộp cả hai nguồn: <b>${num(p)}</b> cách kết thúc bằng ABA, <b>${num(q)}</b> cách kết thúc bằng ABC.`, `Add both sources: <b>${num(p)}</b> ways end in ABA and <b>${num(q)}</b> end in ABC.`] : ["Hàng đầu không vướng gì: <b>6</b> cách ABA và <b>6</b> cách ABC.", "Nothing limits the first row: <b>6</b> ABA ways and <b>6</b> ABC ways."], { show: "count", upto: i, calc: i ? [{ t: `3 × ${num(pp)} + 2 × ${num(qq)} = ${num(p)}`, c: "g0" }, { t: `2 × ${num(pp)} + 2 × ${num(qq)} = ${num(q)}`, c: "g3" }] : [], lines: i ? [1, 2] : [0] }); }
    else push(2, ["Lặp cho từng hàng", "Repeat for every row"], ["Mỗi hàng chỉ cần cập nhật <b>hai con số</b>.", "Each row only updates <b>two numbers</b>."], { show: "shapes", L: A, R: B, lines: [1, 2] });
    const E = small ? { show: "count", upto: n - 1, win: true } : { show: "shapes", L: A, R: B };
    push(3, [`Kết quả: ${num(ans)}`, `Result: ${num(ans)}`], [`Cộng hai số ở hàng cuối${small ? `: ${num(a)} + ${num(b)}` : ""} = <b>${num(ans)}</b>.`, `Add the two numbers of the last row${small ? `: ${num(a)} + ${num(b)}` : ""} = <b>${num(ans)}</b>.`], { ...E, lines: [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi hàng vài phép tính, chỉ nhớ hai số: <b>n bước</b>.", "A few operations per row and two numbers to keep: <b>n steps</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng nhớ từng màu. <b>Gộp các trạng thái có tương lai giống nhau</b>, 12 kiểu hàng chỉ còn 2 con số.", "Do not track each colour. <b>Merge states whose futures match</b>, and 12 rows shrink to 2 numbers."], E);
    return { answer: ans, steps, n, log, num };
  },

  draw(st, g, { n, log, num }) {
    const { W } = g, side = W > 640, C = ["red", "g1", "g2"], row = (k, x, y, r, s, on) => r.forEach((c, i) => g.box(`${k}-${i}`, x + (i - 1) * s, y, s - 3, s - 3, { c: C[c], fill: "solid", r: 4, on })), dx = Math.min(W / 4, 160);
    if (st.show === "grid") { const s = 44; st.rows.forEach((r, i) => row("g" + i, W / 2, 30 + i * s, r, s)); if (n > st.rows.length) g.text("more", W / 2, 30 + st.rows.length * s, "…", { size: 20 }); }
    if (st.show === "shapes" || st.show === "next") { const nx = st.show === "next", y0 = nx ? 104 : 22; if (nx) { row("top", W / 2, 24, st.top, 40); g.text("tl", W / 2, 62, ["hàng trên", "row above"], { size: 14 }); }
      [["L", -1, "ABA", "g0"], ["R", 1, "ABC", "g3"]].forEach(([k, d, w, c]) => { const x = W / 2 + d * dx, l = st[k]; g.text("n" + k, x, y0, [`${l.length} cách ${w}`, `${l.length} ${w}`], { size: 16, bold: true, c }); l.forEach((r, i) => row(k + i, x, y0 + 32 + i * 34, r, 32)); }); }
    if (st.show === "count") { const lab = side ? 90 : 56, tw = Math.min(W - 6, 520), L = (W - tw) / 2, cw = (tw - lab) / 2; [["ABA", "g0"], ["ABC", "g3"]].forEach(([w, c], j) => g.text("h" + j, L + lab + (j + 0.5) * cw, 16, w, { size: 16, bold: true, c })); for (let i = 0; i < n; i++) { const y = 46 + i * 36, kn = i <= st.upto, now = i === st.upto; g.text("r" + i, L + lab - 8, y, [`hàng ${i + 1}`, `row ${i + 1}`], { size: 14, a: "end", c: now ? "ink" : "soft" }); [0, 1].forEach((j) => g.box(`c${i}-${j}`, L + lab + (j + 0.5) * cw, y, cw - 8, 30, { t: kn ? num(log[i][j]) : "", size: 16, bold: now, c: now ? (st.win ? "g2" : j ? "g3" : "g0") : "soft", fill: now ? "tint" : "pane", on: now, r: 6 })); } }
    g.text("floor", 0, Math.max(270, st.show === "count" ? 46 + n * 36 : 0), "");
  },
};
