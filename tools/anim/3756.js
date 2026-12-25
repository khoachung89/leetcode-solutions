const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3756, Concatenate Non-Zero Digits and Multiply by Sum II. Glue the non-zero digits of every prefix into one number. The number of a segment is then the longer prefix minus the shorter one shifted left by as many digits as the segment adds. Viewers play, pause, step or scrub, switch language, change speed and try random digits and queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["305072", [[0, 3], [2, 5], [1, 1]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["10203004", [[0, 7], [1, 3], [4, 6]]] },
    ex1: { name: ["Một chữ số", "A single digit"], input: ["9", [[0, 0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 6), s = arr(n, () => r(0, 9)).map((v, i) => (i % 3 === 1 ? 0 : v)).join(""); return [s, arr(r(1, 3), () => { const a = r(0, n - 1); return [a, r(a, n - 1)]; })];
  },
  code: [
    ["cnt[0] = val[0] = tổng[0] = 0", "cnt[0] = val[0] = sum[0] = 0"],
    ["với mỗi chữ số d ở vị trí i:", "for each digit d at place i:"],
    ["    nếu d ≠ 0:   cnt + 1,   val · 10 + d,   tổng + d", "    if d ≠ 0:   cnt + 1,   val · 10 + d,   sum + d"],
    ["    nếu d = 0:   chép y nguyên sang i + 1", "    if d = 0:   copy everything to i + 1"],
    ["với mỗi truy vấn [l, r]:", "for each query [l, r]:"],
    ["    k = cnt[r + 1] − cnt[l]", "    k = cnt[r + 1] − cnt[l]"],
    ["    x = val[r + 1] − val[l] · 10^k   (mod 10⁹ + 7)", "    x = val[r + 1] − val[l] · 10^k   (mod 10⁹ + 7)"],
    ["    kết quả = x · (tổng[r + 1] − tổng[l])   (mod 10⁹ + 7)", "    result = x · (sum[r + 1] − sum[l])   (mod 10⁹ + 7)"],
  ],

  record([s, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, MD = 1000000007n, C = [0], V = [0n], T = [0], pw = [1n]; for (let i = 0; i < n; i++) { const d = +s[i]; pw.push(pw[i] * 10n % MD); T.push(T[i] + d); C.push(C[i] + (d ? 1 : 0)); V.push(d ? (V[i] * 10n + BigInt(d)) % MD : V[i]); } const R = Q.map(([l, r]) => { const k = C[r + 1] - C[l], x = ((V[r + 1] - V[l] * pw[k]) % MD + MD) % MD, t = T[r + 1] - T[l]; return { l, r, k, x: Number(x), t, v: Number(x * BigInt(t) % MD) }; }), answer = R.map((q) => q.v), U = V.map(Number), q0 = R[0], z = (q) => [...s.slice(q.l, q.r + 1)].filter((c) => c !== "0").join("") || "0";
    push(0, ["Bỏ số 0, đọc thành số x", "Drop zeros, read a number x"], [`Truy vấn [${q0.l}, ${q0.r}]: "${s.slice(q0.l, q0.r + 1)}" → x = <b>${z(q0)}</b>, tổng chữ số ${q0.t}.`, `Query [${q0.l}, ${q0.r}]: "${s.slice(q0.l, q0.r + 1)}" → x = <b>${z(q0)}</b>, digit sum ${q0.t}.`], { q: 0 });
    push(0, ["Kết quả = x · tổng chữ số", "Result = x · digit sum"], [`${num(q0.x)} · ${q0.t} = <b>${num(q0.v)}</b>. Mọi phép tính lấy dư theo 10⁹ + 7.`, `${numE(q0.x)} · ${q0.t} = <b>${numE(q0.v)}</b>. Everything is taken mod 10⁹ + 7.`], { q: 0, rs: 1 });
    push(1, ["Mỗi truy vấn đọc lại đoạn?", "Reread the segment every time?"], ["100.000 truy vấn trên 100.000 chữ số: <b>10 tỉ</b> bước.", "100,000 queries over 100,000 digits: <b>10 billion</b> steps."], { q: 0 });
    push(1, ["Lấy hiệu hai số ghép?", "Subtract two glued numbers?"], ["Trừ thẳng thì sai: số của phần đầu đã bị <b>đẩy sang trái</b> khi ghép thêm chữ số.", "A plain difference is wrong: the prefix has been <b>pushed left</b> by the added digits."], { q: 0 });
    push(2, ["Ba bảng theo đoạn đầu", "Three prefix tables"], ["Với mỗi đoạn đầu: <b>số chữ số khác 0</b>, <b>số ghép được</b>, và <b>tổng</b>.", "For each prefix: <b>how many non-zero digits</b>, <b>the glued number</b>, and <b>the sum</b>."], { t: 0, lines: [0] });
    for (let i = 0; i < Math.min(n, 9); i++) { const d = +s[i]; push(2, [`Chữ số ${d} ở vị trí ${i}`, `Digit ${d} at place ${i}`], d ? [`Số ghép: ${num(U[i])} · 10 + ${d} = <b>${num(U[i + 1])}</b>.`, `Glued: ${numE(U[i])} · 10 + ${d} = <b>${numE(U[i + 1])}</b>.`] : ["Số 0 thì bỏ qua: <b>chép y nguyên</b>.", "A zero is skipped: <b>copy as is</b>."], { t: i + 1, at: i, lines: d ? [1, 2] : [1, 3] }); }
    R.slice(0, 5).forEach((q, j) => { const mb = n > 9; push(2, [`Truy vấn [${q.l}, ${q.r}]: k = ${C[q.r + 1]} − ${C[q.l]} = ${q.k}`, `Query [${q.l}, ${q.r}]: k = ${C[q.r + 1]} − ${C[q.l]} = ${q.k}`], [`Lấy cột ${q.r + 1} và cột ${q.l}. Đoạn này có <b>${q.k}</b> chữ số khác 0.`, `Take columns ${q.r + 1} and ${q.l}. The segment has <b>${q.k}</b> non-zero digit${es(q.k)}.`], { t: n, q: j, rs: j, lines: [4, 5] }); push(2, mb ? [`x = ${num(q.x)}`, `x = ${numE(q.x)}`] : [`x = ${num(U[q.r + 1])} − ${num(U[q.l])} · ${num(10 ** q.k)} = ${num(q.x)}`, `x = ${numE(U[q.r + 1])} − ${numE(U[q.l])} · ${numE(10 ** q.k)} = ${numE(q.x)}`], [`Tổng: ${T[q.r + 1]} − ${T[q.l]} = ${q.t}. Kết quả ${num(q.x)} · ${q.t} → <b>${num(q.v)}</b>.`, `Sum: ${T[q.r + 1]} − ${T[q.l]} = ${q.t}. Result ${numE(q.x)} · ${q.t} → <b>${numE(q.v)}</b>.`], { t: n, q: j, rs: j + 1, lines: [6, 7] }); });
    end([`<b>[${answer.slice(0, 8).join(", ")}${answer.length > 8 ? ", …" : ""}]</b>`, `<b>[${answer.slice(0, 8).join(", ")}${answer.length > 8 ? ", …" : ""}]</b>`], ["Lập bảng một lượt, mỗi truy vấn <b>O(1)</b>.", "Build the tables in one pass, then <b>O(1)</b> per query."], ["Số của một đoạn = tiền tố dài − tiền tố ngắn <b>đã dịch trái</b>. Giống băm chuỗi.", "A segment's number = long prefix − short prefix <b>shifted left</b>. Just like rolling hashes."], { t: n, rs: R.length, lines: [7] });
    return { answer, steps, s, Q, C, U, T, n };
  },

  draw(st, g, { s, Q, C, U, T, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const q = st.q == null ? null : Q[st.q], sw = 58, c = Math.min(46, (W - 8 - sw) / (n + 1)), x0 = (W - sw - c * (n + 1)) / 2 + sw, X = (i) => x0 + (i + 0.5) * c, yd = y + 34;
    g.text("sl", x0 - 30, yd, ["chuỗi s", "string s"], { size: 13 }); [...s].forEach((h, i) => { g.box("d" + i, X(i + 1), yd, c - 5, 34, { t: h, size: 17, bold: true, r: 6, ...look(q ? (i >= q[0] && i <= q[1] ? (h === "0" ? "~" : "g1!") : "-") : i === st.at ? (h === "0" ? "!" : "g1!") : st.t == null || i < st.t ? (h === "0" ? "" : "g1") : "-") }); g.text("di" + i, X(i + 1), yd - 26, i, { size: 12.5 }); }); y = yd + 24;
    if (st.t != null) { const M = [C, U, T], N = [["đếm", "count"], ["số ghép", "glued"], ["tổng", "sum"]]; M.forEach((A, r) => { const yy = y + 16 + r * 34; g.text("rl" + r, x0 - 30, yy, N[r], { size: 13 }); A.forEach((v, i) => { const on = q && (i === q[0] || i === q[1] + 1), str = i <= st.t ? String(v) : ""; g.box(`m${r}_${i}`, X(i), yy, c - 3, 29, { t: str, size: Math.max(11, Math.min(15, (c - 7) / Math.max(1, str.length) * 1.8)), bold: true, r: 5, ...look(i > st.t ? "~" : on ? (i === q[0] ? "g3!" : "g0!") : q ? "-" : ["g4", "g0", "g3"][r] + (i === st.t && st.at != null ? "!" : "")) }); }); }); y += 106; A0(); }
    function A0() { for (let i = 0; i <= n; i++) g.text("ci" + i, X(i), y + 4, i, { size: 12.5 }); y += 18; }
    if (st.rs != null && st.rs > 0 && !st.done) chips("r", Q.slice(0, st.rs).map(([a, b], i) => `[${a}, ${b}] → ${answer[i]}`), (v, i) => (i === st.q ? "g2!" : "g2"), { size: 14 }); if (st.done) ans("[" + answer.slice(0, 4).join(", ") + (answer.length > 4 ? ", …" : "") + "]");
    g.text("floor", 0, y, "");
  },
};
