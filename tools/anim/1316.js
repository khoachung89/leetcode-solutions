const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1316, Distinct Echo Substrings. A table tells how many letters match when reading from two positions together, so each echo check is one lookup. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a string matching table visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aababab"] },
    same: { name: ["Toàn chữ a", "All letters a"], input: ["aaaaaa"] },
    none: { name: ["Không có đoạn nào", "None at all"], input: ["abcacb"] },
  },
  random() { const n = 6 + Math.floor(Math.random() * 3), k = Math.random() < 0.7 ? 2 : 3; return [Array.from({ length: n }, () => "abc"[Math.floor(Math.random() * k)]).join("")]; },
  code: [
    ["# lcp[i][j]: đọc cùng lúc từ i và từ j, giống nhau mấy chữ", "# lcp[i][j]: reading from i and j together, how many letters match"],
    ["for i từ cuối về đầu, mỗi j > i:", "for i from the end to the start, each j > i:"],
    "    lcp[i][j] = lcp[i+1][j+1] + 1 if s[i] == s[j] else 0",
    ["for mỗi nửa dài L, mỗi vị trí i:", "for each half length L, each position i:"],
    ["    if lcp[i][i+L] >= L:               # hai nửa giống nhau", "    if lcp[i][i+L] >= L:               # the halves are equal"],
    ["        if mọi q < i có lcp[q][i] < 2L: # chưa từng gặp", "        if lcp[q][i] < 2L for all q < i: # not seen before"],
    "            count += 1",
    "return count",
  ],

  record([s]) {
    const n = s.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), pl = (x, one, many) => `${x} ${x === 1 ? one : many}`, Q = (t) => `“${t}”`;
    const lcp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0)); for (let i = n - 1; i >= 0; i--) for (let j = n - 1; j > i; j--) lcp[i][j] = s[i] === s[j] ? lcp[i + 1][j + 1] + 1 : 0;
    const best = Array(n).fill(0); for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) best[j] = Math.max(best[j], lcp[i][j]);
    const hits = []; let count = 0; for (let L = 1; 2 * L <= n; L++) { hits[L] = []; for (let i = 0; i + 2 * L <= n; i++) if (lcp[i][i + L] >= L) { const first = best[i] < 2 * L; if (first) count++; hits[L].push({ i, first, t: s.slice(i, i + 2 * L), q: first ? -1 : lcp.findIndex((r, q) => q < i && r[i] >= 2 * L) }); } }
    if (n <= 60) { const z = new Set(); for (let i = 0; i < n; i++) for (let L = 1; i + 2 * L <= n; L++) if (s.slice(i, i + L) === s.slice(i + L, i + 2 * L)) z.add(s.slice(i, i + 2 * L)); if (z.size !== count) throw new Error(`a set of substrings gives ${z.size}, not ${count}`); }
    const all = hits.flat(), firsts = all.filter((h) => h.first).map((h) => h.t), dup = all.length - firsts.length;

    push(0, ["Đoạn lặp đôi", "A piece said twice"], [`Đếm các đoạn liền nhau có dạng <b>x ghép với chính x</b>, như “abab” là ab + ab. Đoạn trùng nội dung chỉ tính <b>một lần</b>.`, `Count substrings of the form <b>x followed by x</b>, like “abab” = ab + ab. Repeats of the same text count <b>once</b>.`], {});
    push(1, ["So từng cặp nửa?", "Compare every pair of halves?"], ["Có khoảng n² đoạn, mỗi đoạn lại <b>so từng chữ</b> rồi cất vào tập hợp: cỡ <b>n³ bước</b>. Các lần so <b>lặp lại nhau</b> rất nhiều.", "There are about n² substrings, and each is <b>compared letter by letter</b> and stored in a set: about <b>n³ steps</b>. Those comparisons <b>overlap</b> a lot."], {});
    push(2, ["Đếm số chữ giống nhau", "Count matching letters"], ["Ô (i, j) trả lời: đọc cùng lúc từ i và từ j thì <b>giống nhau mấy chữ</b> trước khi lệch?", "Cell (i, j) answers: reading from i and from j together, <b>how many letters match</b> before they differ?"], { lines: [0] });
    let eq = null, ne = null; for (let i = n - 2; i >= 0; i--) for (let j = i + 1; j < n; j++) { if (lcp[i][j] >= 2 && (!eq || lcp[i][j] > lcp[eq[0]][eq[1]]) && lcp[i][j] <= 3) eq = [i, j]; } if (!eq) for (let i = n - 2; i >= 0 && !eq; i--) for (let j = i + 1; j < n; j++) if (lcp[i][j]) { eq = [i, j]; break; } for (let i = n - 2; i >= 0 && !ne; i--) for (let j = i + 1; j < n; j++) if (!lcp[i][j]) { ne = [i, j]; break; }
    const ex = [ne && [ne, 0], eq && [eq, 1]].filter(Boolean).sort((a, b) => b[0][0] - a[0][0] || a[0][1] - b[0][1]);
    ex.forEach(([[i, j], ok]) => { const v = lcp[i][j]; push(2, ok ? ["Giống thì cộng 1", "Equal: add 1"] : ["Khác thì là 0", "Different: 0"], ok ? [`Vị trí ${i} và ${j} đều là <b>${s[i]}</b>, nên bằng <b>ô chéo dưới bên phải cộng 1</b>.`, `Positions ${i} and ${j} are both <b>${s[i]}</b>, so take <b>the cell diagonally below, plus 1</b>.`] : [`Vị trí ${i} là <b>${s[i]}</b>, vị trí ${j} là <b>${s[j]}</b>: lệch ngay chữ đầu.`, `Position ${i} is <b>${s[i]}</b> and position ${j} is <b>${s[j]}</b>: they differ at once.`], { upto: [i, j], pair: [i, j, v], calc: [{ t: ok ? `${v - 1} + 1 = ${v}` : `${s[i]} ≠ ${s[j]} → 0`, c: ok ? "g2" : "g1" }], lines: [1, 2] }); });
    push(2, ["Xong cả bảng", "The table is done"], ["Mỗi ô chỉ cần <b>một bước</b>. Giờ muốn biết hai nửa có giống nhau không thì <b>tra một ô</b>.", "Each cell took <b>one step</b>. Whether two halves are equal is now <b>a single lookup</b>."], { upto: [0, 0], lines: [1, 2] });
    const got = []; let quiet = []; const shown = n <= 9; if (shown) for (let L = 1; 2 * L <= n; L++) { const h = hits[L], f = h.filter((x) => x.first), d = h.filter((x) => !x.first); f.forEach((x) => got.push(x.t)); const txt = (l) => [f.length ? (l ? `Found ${f.map((x) => `<b>${Q(x.t)}</b>`).join(", ")}.` : `Có ${f.map((x) => `<b>${Q(x.t)}</b>`).join(", ")}.`) : "", d.length ? (l ? `${Q(d[0].t)} at ${d[0].i} was <b>already seen at ${d[0].q}</b>, so skip it.` : `${Q(d[0].t)} ở ${d[0].i} <b>đã gặp ở ${d[0].q}</b> nên bỏ.`) : ""].filter(Boolean).join(" ");
      push(2, [`Nửa dài ${L}`, `Half length ${L}`], [`Xét các ô (i, i + ${L}): cần <b>ít nhất ${L}</b>. ${h.length ? txt(0) : "Không ô nào đủ."}`, `Check the cells (i, i + ${L}): they need <b>at least ${L}</b>. ${h.length ? txt(1) : "None is large enough."}`], { upto: [0, 0], L, hits: h, got: got.slice(), lines: h.length ? (d.length || f.length ? [3, 4, 5, ...(f.length ? [6] : [])] : [3, 4]) : [3, 4] }); }
    else push(2, ["Tra từng nửa dài L", "Look up each half length L"], ["Với mỗi L, xem ô (i, i + L) có <b>ít nhất L</b> không.", "For each L, see whether cell (i, i + L) is <b>at least L</b>."], { upto: [0, 0], lines: [3, 4, 5, 6] });
    const E = { upto: [0, 0], end: true, got: firsts };
    push(3, [`Kết quả: ${count}`, `Result: ${count}`], count ? [`Có <b>${count} đoạn</b> khác nhau${dup ? `, đã bỏ ${dup} lần gặp lại` : ""}.`, `There ${count === 1 ? "is" : "are"} <b>${pl(count, "distinct echo", "distinct echoes")}</b>${dup ? `, after skipping ${pl(dup, "repeat", "repeats")}` : ""}.`] : ["<b>Không đoạn nào</b> có hai nửa giống nhau.", "<b>No substring</b> has two equal halves."], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Điền bảng <b>n² bước</b>, tra cũng n² bước. Mỗi hàng chỉ cần hàng ngay dưới, nên giữ <b>hai hàng</b> là đủ.", "Filling takes <b>n² steps</b> and the lookups n² more. Each row needs only the row below, so keeping <b>two rows</b> is enough."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Phải so nhiều đoạn của <b>cùng một chuỗi</b>? Tính sẵn <b>số chữ giống nhau từ mỗi cặp vị trí</b>, rồi mỗi lần so chỉ là một lần tra.", "Comparing many pieces of <b>one string</b>? Precompute <b>the match length for every pair of positions</b>; each comparison is then one lookup."], E);
    return { answer: count, steps, s, n, lcp };
  },

  draw(st, g, { s, n, lcp }) {
    const { W } = g, N = Math.min(n, 9), w = Math.min(38, 300 / N), Q = Math.min(36, 232 / N), Xw = (k) => W / 2 + (k - (N - 1) / 2) * w, x0 = W / 2 - (N * Q) / 2 + 12, X = (j) => x0 + (j + 0.5) * Q, top = 92, Y = (i) => top + (i + 0.5) * Q, p = st.pair, half = st.hits?.find((h) => h.first) || st.hits?.[0];
    const col = (k) => { if (p) { if (p[2]) return k >= p[1] && k < p[1] + p[2] ? "g2" : k >= p[0] && k < p[0] + p[2] ? "g0" : 0; return k === p[0] || k === p[1] ? "g1" : 0; } if (half) return k >= half.i && k < half.i + st.L ? "g0" : k >= half.i + st.L && k < half.i + 2 * st.L ? "g2" : 0; return 0; };
    for (let k = 0; k < N; k++) { const c = col(k); g.box("w" + k, Xw(k), 20, w - 4, 34, { t: s[k], size: 20, bold: true, c: c || "soft", fill: c ? "tint" : "pane", r: 5 }); g.text("i" + k, Xw(k), 48, String(k), { size: 14, dim: !c && !!(p || half) }); }
    for (let k = 0; k < N; k++) { if (k) g.text("h" + k, X(k), top - 12, String(k), { size: 14 }); if (k < N - 1) g.text("v" + k, X(k) - 6, Y(k), String(k), { size: 14, a: "end" }); }
    for (let i = 0; i < N - 1; i++) for (let j = i + 1; j < N; j++) { const u = st.upto, known = u && (i > u[0] || (i === u[0] && j >= u[1])) , on = p && i === p[0] && j === p[1], src = p && p[2] > 0 && i === p[0] + 1 && j === p[1] + 1, d = st.L && j - i === st.L && i + 2 * st.L <= n, h = d && st.hits.find((x) => x.i === i), v = lcp[i][j];
      g.box(`c${i}_${j}`, X(j), Y(i), Q - 3, Q - 3, { t: known ? String(v) : "", size: Math.min(17, Q - 9), bold: true, c: on ? (p[2] ? "g2" : "g1") : src ? "g0" : h ? (h.first ? "g2" : "g3") : d ? "g1" : known && v && !st.L ? "g0" : "soft", fill: known && (on || src || h || (v && !st.L)) ? "tint" : "pane", on: !!(on || src || h || d), dim: !!st.L && !d, r: 4 }); }
    const y = top + (N - 1) * Q + 26, z = st.got || []; if (z.length) { const ww = z.map((t) => t.length * 9 + 18), tot = ww.reduce((a, b) => a + b + 6, -6); let x = W / 2 - tot / 2; z.forEach((t, k) => { g.box("g" + t, x + ww[k] / 2, y, ww[k], 28, { t, size: 16, bold: true, c: "g2", fill: "tint", r: 4 }); x += ww[k] + 6; }); } g.text("floor", 0, y + 16, "");
  },
};
