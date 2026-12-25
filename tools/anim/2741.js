const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2741, Special Permutations. Lines join numbers that may stand side by side, so we count walks through all of them. Half-built orders with the same set of used numbers and the same last number share one future, so they share one cell. Viewers play, pause, step or scrub, switch language, change speed and try random two to four different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 3, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 6]] },
    ex1: { name: ["Không ai cạnh ai được", "Nobody can be neighbours"], input: [[3, 5, 7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(2, 4); while (S.size < n) S.add([1, 2, 3, 4, 6, 8, 9, 12, 5, 10][r(0, 9)]); return [[...S]];
  },
  code: [
    ["cách[{i}][i] = 1     với mỗi i", "ways[{i}][i] = 1     for each i"],
    ["với mỗi tập đã dùng S,     số cuối c thuộc S:", "for each used set S,     last number c in S:"],
    ["    với mỗi số k ngoài S:     k chia hết cho c   hoặc   c chia hết cho k:", "    for each k outside S:     k divisible by c   or   c divisible by k:"],
    ["        cách[S + k][k] += cách[S][c]", "        ways[S + k][k] += ways[S][c]"],
    ["trả về tổng cách[tất cả][c] mod 1.000.000.007", "return the sum of ways[all][c] mod 1,000,000,007"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = 1000000007, sm = n <= 4 && A.every((v) => v < 1000), ok = A.map((a) => A.map((b) => a !== b && (a % b === 0 || b % a === 0))), N = 1 << n, D = new Float64Array(N * n); for (let i = 0; i < n; i++) D[(1 << i) * n + i] = 1; for (let m = 1; m < N; m++) for (let c = 0; c < n; c++) { const w = D[m * n + c]; if (!w) continue; for (let k = 0; k < n; k++) if (!((m >> k) & 1) && ok[c][k]) { const q = (m | (1 << k)) * n + k; D[q] = (D[q] + w) % M; } } let answer = 0; for (let c = 0; c < n; c++) answer = (answer + D[(N - 1) * n + c]) % M; const E = []; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (ok[i][j]) E.push([i, j]); let W1 = null; if (sm && answer) { const go = (p) => { if (W1) return; if (p.length === n) { W1 = [...p]; return; } for (let k = 0; k < n; k++) if (!p.includes(k) && (!p.length || ok[p.at(-1)][k])) go([...p, k]); }; go([]); } let f = 1; for (let i = 2; i <= n; i++) f *= i; const lv = (z) => { const R = []; for (let m = 1; m < N; m++) { const S = []; for (let i = 0; i < n; i++) if ((m >> i) & 1) S.push(i); if (S.length === z) R.push({ S, v: A.map((_, c) => (S.includes(c) ? D[m * n + c] : null)) }); } return R; };
    push(0, ["Hai số kề nhau phải chia hết cho nhau", "Neighbours must divide one another"], ["Xếp mọi số thành một hàng. Có bao nhiêu cách?", "Put all the numbers in a row. How many ways?"], {});
    push(0, [`Có ${num(answer)} cách`, `There ${answer === 1 ? "is 1 way" : `are ${numE(answer)} ways`}`], W1 ? [`Ví dụ <b>${W1.map((i) => A[i]).join(", ")}</b>.`, `For example <b>${W1.map((i) => A[i]).join(", ")}</b>.`] : answer ? ["Lấy phần dư khi chia 1.000.000.007.", "Taken modulo 1,000,000,007."] : ["Không xếp được hàng nào.", "No row is possible."], { g: true, W1 });
    push(1, ["Thử mọi hoán vị?", "Try every order?"], [`Với 14 số có <b>87.178.291.200</b> hoán vị. Ở đây là ${num(f)}.`, `14 numbers have <b>87,178,291,200</b> orders. Here there are ${numE(f)}.`], { g: true });
    push(2, ["Chỉ nhớ tập đã dùng và số cuối", "Remember the used set and the last number"], ["Thứ tự bên trong không ảnh hưởng gì tới phần sau, nên <b>gộp lại mà đếm</b>.", "The order inside does not affect what follows, so <b>count them together</b>."], { g: true, lines: [0, 1] });
    if (sm) for (let z = 1; z <= n; z++) { const R = lv(z), s = R.reduce((a, q) => a + q.v.reduce((b, v) => b + (v || 0), 0), 0); push(2, z === 1 ? ["Một số: mỗi số một cách", "One number: one way each"] : z === n ? ["Dùng hết mọi số", "All numbers used"] : [`Dùng ${z} số`, `${z} numbers used`], z === n ? [`Cộng cả hàng: <b>${answer}</b>.`, `Add the row: <b>${answer}</b>.`] : [`Hàng là tập đã dùng, cột là số đứng cuối. Có <b>${s}</b> dãy hợp lệ.`, `Rows are used sets, columns the last number. <b>${s}</b> valid row${es(s)} so far.`], { g: true, R, z, lines: z === 1 ? [0] : z === n ? [2, 3, 4] : [1, 2, 3] }); } else push(2, ["Điền bảng theo tập lớn dần", "Fill the table by growing sets"], [`2ⁿ tập × n số cuối.`, `2ⁿ sets × n last numbers.`], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> cách.`, `<b>${numE(answer)}</b> way${es(answer)}.`], ["Tập × số cuối × số kế tiếp: <b>O(2ⁿ × n²)</b>.", "Sets × last × next: <b>O(2ⁿ × n²)</b>."], ["n nhỏ (≤ 20) và phải dùng <b>mọi phần tử</b>? Nghĩ tới tập con làm trạng thái.", "Small n (≤ 20) and <b>every element</b> must be used? Think of subsets as states."], { g: true, W1, lines: [4] });
    return { answer, steps, A, E, sm, n, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, E, sm, n, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const P = n === 2 ? [[0.25, 0.5], [0.75, 0.5]] : n === 3 ? [[0.2, 0.85], [0.5, 0.15], [0.8, 0.85]] : [[0.25, 0.12], [0.75, 0.12], [0.75, 0.88], [0.25, 0.88]], w = st.W1, on = (a, b) => w && w.some((v, i) => i && ((w[i - 1] === a && v === b) || (w[i - 1] === b && v === a))); graph("gr", P.map((p, i) => [...p, String(A[i])]), st.g ? E.map((e) => [...e, ""]) : [], (i) => (w ? "g2!" : "g0"), (i) => (w && on(E[i][0], E[i][1]) ? "g2!" : w ? "-" : ""), { h: 118, w: 190, r: 19 }); if (st.R) { y += 4; table("t", st.R.map((q) => q.v), (v) => (v ? (st.z === n ? "g2!" : "g2") : "-"), { side: st.R.map((q) => "{" + q.S.map((i) => A[i]).join(", ") + "}"), top: A.map((v) => String(v)), sw: 92, max: 44, h: 25, size: 14 }); } else if (st.g && !w) note("nn", ["có đường nối: được đứng cạnh nhau", "a line means they may be neighbours"], { size: 12.5 }); }
    if (st.done) ans([`${out} cách`, `${outE} way${one ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
