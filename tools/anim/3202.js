const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3202, Find the Maximum Length of Valid Subsequence II. Equal neighbor sums force every second element to share a remainder, so a valid pick just alternates between two remainders. A small table keeps the longest pick for each ordered pair. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 2, 3, 1, 4, 5, 3], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 2] },
    ex1: { name: ["Các số cùng số dư", "All with the same remainder"], input: [[5, 1, 9, 13], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 4); return [arr(r(4, 8), () => r(1, 12)), k];
  },
  code: [
    ["bảng[trước][sau] = 0     với mọi cặp số dư", "table[prev][last] = 0     for every pair of remainders"],
    ["với mỗi số x,     r = x mod k:", "for each number x,     r = x mod k:"],
    ["    với mỗi số dư p:", "    for each remainder p:"],
    ["        bảng[p][r] = bảng[r][p] + 1          (nối sau dãy đang chờ r)", "        table[p][r] = table[r][p] + 1          (extend the pick that waits for r)"],
    ["trả về số lớn nhất trong bảng", "return the largest number in the table"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && k <= 5, R = A.map((x) => x % k), D = Array.from({ length: k }, () => new Int32Array(k)), T = []; let answer = 0, bp = 0, br = 0; for (let i = 0; i < n; i++) { const r = R[i], ne = []; for (let p = 0; p < k; p++) ne.push(D[r][p] + 1); for (let p = 0; p < k; p++) { D[p][r] = p === r ? D[r][r] + 1 : D[r][p] + 1; if (D[p][r] > answer) { answer = D[p][r]; bp = p; br = r; } } if (sm) T.push({ i, r, D: D.map((w) => [...w]) }); }
    const gr = (a, b) => { const o = []; let w = a; for (let i = 0; i < n; i++) if (R[i] === w) { o.push(i); w = w === a ? b : a; } return o; }; let pk = gr(bp, br); const p2 = gr(br, bp); if (p2.length > pk.length) pk = p2;
    push(0, [`Dãy con: tổng hai số kề cùng số dư khi chia ${num(k)}`, `Neighbor sums with one remainder modulo ${numE(k)}`], ["Bỏ bớt số, giữ thứ tự. Mọi tổng <b>hai số kề nhau</b> phải có cùng số dư. Lấy dài nhất.", "Drop some numbers, keep the order. All sums of <b>two neighbors</b> need the same remainder. Make it longest."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], sm ? [`Các số dư lần lượt là <b>${pk.map((i) => R[i]).join(", ")}</b>.`, `Its remainders are <b>${pk.map((i) => R[i]).join(", ")}</b>.`] : ["Các số dư luân phiên giữa hai giá trị.", "Its remainders alternate between two values."], { S: pk, rm: true });
    push(1, ["Thử mọi dãy con?", "Try every pick?"], [`Có <b>2ⁿ</b> dãy con. Thử từng số dư đích rồi dò O(n²) cũng quá chậm.`, `There are <b>2ⁿ</b> picks. Trying each target remainder with an O(n²) search is too slow as well.`], {});
    push(2, ["Ba số liền nhau a, b, c", "Three in a row: a, b, c"], ["a + b và b + c cùng số dư, nên <b>a và c cùng số dư</b>. Dãy chỉ luân phiên giữa hai số dư.", "a + b and b + c share a remainder, so <b>a and c do too</b>. The pick just alternates between two remainders."], { rm: true, D: sm ? D.map((w) => [...w].fill(0)) : null, lines: [0] });
    T.forEach((t) => push(2, [`Số ${A[t.i]}, dư ${t.r}: tính lại cột ${t.r}`, `Number ${A[t.i]}, remainder ${t.r}: redo column ${t.r}`], [`Mỗi ô (p, ${t.r}) lấy ô đối xứng (${t.r}, p) <b>cộng 1</b>.`, `Each cell (p, ${t.r}) takes the mirrored cell (${t.r}, p) <b>plus 1</b>.`], { rm: true, ...t, lines: [1, 2, 3] })); if (!sm) push(2, ["Mỗi số tính lại một cột", "Each number redoes one column"], ["Ô (p, r) lấy ô (r, p) cộng 1.", "Cell (p, r) takes cell (r, p) plus 1."], { lines: [1, 2, 3] });
    end([`Dãy con dài nhất có <b>${num(answer)}</b> số.`, `The longest pick has <b>${numE(answer)}</b> numbers.`], ["Mỗi số cập nhật k ô: <b>O(n × k)</b>.", "Each number updates k cells: <b>O(n × k)</b>."], ["Điều kiện trên các tổng kề nhau? <b>Trừ hai tổng cho nhau</b> để thấy quy luật.", "A rule on neighbor sums? <b>Subtract one from the next</b> to see the pattern."], { S: pk, rm: true, D: sm ? D.map((w) => [...w]) : null, bs: [bp, br], lines: [4] });
    return { answer, steps, A, k, n, sm, R };
  },

  draw(st, g, { A, k, n, sm, R, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "soft"], S = st.S, lk = (i) => (S ? (S.includes(i) ? co[R[i]] + "!" : "-") : st.i != null ? (i === st.i ? co[R[i]] + "!" : i < st.i ? co[R[i]] : "-") : st.rm ? co[R[i]] : ""); cells("a", A, (_, i) => lk(i), { max: 42, h: 34, idx: false }); if (st.rm) { note("rn", [`số dư khi chia ${k}:`, `remainders modulo ${k}:`], { size: 13 }); cells("r", R, (_, i) => lk(i), { max: 42, h: 26, idx: false }); } if (st.D) table("t", st.D.map((w) => [...w]), (v, i, j) => (st.bs ? (i === st.bs[0] && j === st.bs[1] ? "g2#" : "") : st.r === j ? co[j] + "!" : st.r === i ? co[i] + "~" : ""), { top: Array.from({ length: k }, (_, x) => [`sau ${x}`, `last ${x}`]), side: Array.from({ length: k }, (_, x) => [`trước ${x}`, `prev ${x}`]), sw: 58, max: 46, h: 27 }); }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
