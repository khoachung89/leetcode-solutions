const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2588, Count the Number of Beautiful Subarrays. Clearing a bit in two places at once means every bit must appear an even number of times, so the XOR of the stretch is 0. That happens exactly between two equal running XORs (circles joined by an arc). Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of values 0 to 7.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 2, 3, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 3, 1, 2, 4]] },
    ex1: { name: ["Không có đoạn nào", "None at all"], input: [[1, 10, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(0, 5))];
  },
  code: [
    ["x = 0,     thấy = {0: 1},     đếm = 0", "x = 0,     seen = {0: 1},     count = 0"],
    ["với mỗi số a:", "for each number a:"],
    ["    x = x XOR a          (XOR dồn từ đầu)", "    x = x XOR a          (running XOR)"],
    ["    đếm += thấy[x]          (mỗi lần x đã có mặt là một đoạn đẹp)", "    count += seen[x]          (each earlier x closes a beautiful stretch)"],
    ["    thấy[x] += 1", "    seen[x] += 1"],
    ["trả về đếm", "return count"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 16), P = [0], H = new Map([[0, 1]]), T = []; let answer = 0, x = 0, B = null; A.forEach((a, i) => { x ^= a; const c = H.get(x) || 0; answer += c; H.set(x, c + 1); P.push(x); if (sm) { const js = []; for (let j = 0; j <= i; j++) if (P[j] === x) js.push(j); if (js.length && (!B || i + 1 - js[0] > B[1] - B[0])) B = [js[0], i + 1]; T.push({ i, a, x, js, c, tot: answer, H: [...H].map(([k, v]) => `${k}: ${v}`), at: [...H.keys()].indexOf(x), was: P[i] }); } });
    push(0, ["Đoạn nào xoá hết về 0 được?", "Which stretches can be cleared to 0?"], ["Mỗi thao tác tắt <b>cùng một bit</b> ở <b>hai số</b> trong đoạn. Đếm các đoạn làm mọi số về 0.", "Each move switches off <b>the same bit</b> in <b>two numbers</b> of the stretch. Count those that can reach all 0."], { bits: true });
    push(0, [`Có ${num(answer)} đoạn đẹp`, `${numE(answer)} beautiful stretch${answer === 1 ? "" : "es"}`], B ? ["Ví dụ đoạn xanh lá: bit nào cũng bật <b>số chẵn lần</b>.", "For example the green one: each bit is on <b>an even number of times</b>."] : ["Đoạn nào cũng có bit bật số lẻ lần.", "Every stretch has some bit on an odd number of times."], { bits: true, B });
    push(1, ["Mô phỏng cho từng đoạn?", "Simulate every stretch?"], ["Có <b>O(n²)</b> đoạn, và mỗi đoạn lại phải xoá từng cặp bit.", "There are <b>O(n²)</b> stretches, each needing its bits cleared pair by pair."], { bits: true });
    push(2, ["Số chẵn lần nghĩa là XOR = 0", "Even times means XOR = 0"], ["Đoạn giữa hai mốc có XOR bằng 0 đúng khi <b>XOR dồn ở hai mốc bằng nhau</b>.", "A stretch between two marks has XOR 0 exactly when <b>the running XORs at both marks are equal</b>."], { k: 0, H: ["0: 1"], lines: [0] });
    T.forEach((t) => push(2, [`XOR dồn: ${t.was} XOR ${t.a} = ${t.x}`, `Running XOR: ${t.was} XOR ${t.a} = ${t.x}`], t.c ? [`Đã gặp ${t.x} trước đó ${t.c} lần: thêm <b>${t.c}</b> đoạn. Tổng ${t.tot}.`, `${t.x} was seen ${t.c} time${es(t.c)}: <b>${t.c}</b> more. Total ${t.tot}.`] : [`Chưa từng gặp ${t.x}. Ghi lại.`, `${t.x} is new. Note it down.`], { ...t, k: t.i + 1, lines: t.c ? [1, 2, 3, 4] : [1, 2, 4] })); if (!T.length) push(2, ["Đếm các cặp XOR dồn bằng nhau", "Count equal running XORs"], ["Dùng bảng băm, đi một lượt.", "With a hash map, in one pass."], { lines: [1, 2, 3, 4] });
    end([`Số đoạn đẹp: <b>${num(answer)}</b>.`, `Beautiful stretches: <b>${numE(answer)}</b>.`], ["Một lượt với bảng băm: <b>O(n)</b>.", "One pass with a hash map: <b>O(n)</b>."], ["Xoá từng cặp giống nhau? Nghĩ tới <b>XOR</b>. Đếm đoạn? Nghĩ tới <b>tổng dồn</b>.", "Removing equal pairs? Think <b>XOR</b>. Counting stretches? Think <b>running totals</b>."], { bits: true, B, lines: [5] });
    return { answer, steps, A, P, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, P, n, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else if (st.bits) { const nb = Math.max(1, Math.floor(Math.log2(Math.max(1, ...A))) + 1), rows = [A]; for (let b = nb - 1; b >= 0; b--) rows.push(A.map((v) => (v >> b) & 1)); const inn = (j) => st.B && j >= st.B[0] && j < st.B[1]; table("t", rows, (v, i, j) => (i ? (v ? (inn(j) ? "g2" : "g0") : "-") : inn(j) ? "g2!" : st.B ? "-" : ""), { side: [g.t(["số", "number"]), ...Array.from({ length: nb }, (_, q) => `bit ${2 ** (nb - 1 - q)}`)], sw: 54, max: 42, h: 28, size: 14 }); } else { const c = Math.min(40, (W - 40) / n), x0 = W / 2 - c * n / 2, X = (i) => x0 + c * i, y1 = y + 52, k = st.k; for (let i = 0; i <= n; i++) g.box("p" + i, X(i), y1, 26, 26, { t: i <= k ? String(P[i]) : "", size: 14, bold: true, r: 13, c: i === k && st.i != null ? (st.c ? "g2" : "g1") : (st.js || []).includes(i) ? "g2" : i <= k ? "g3" : "soft", fill: i <= k ? "tint" : "pane", dash: i > k, on: (i === k && st.i != null) || (st.js || []).includes(i) }); (st.js || []).forEach((j) => g.line("a" + j, X(j), y1 - 14, X(k), y1 - 14, { c: "g2", w: 2.6, bend: Math.min(34, 10 + 5 * (k - j)) })); const y2 = y1 + 36; A.forEach((v, i) => g.box("v" + i, X(i) + c / 2, y2, c - 5, 30, { t: String(v), size: 15, bold: true, r: 6, c: i === st.i ? "g1" : "soft", fill: i === st.i ? "tint" : "pane", on: i === st.i })); y = y2 + 22; note("n", ["các XOR dồn đã gặp (giá trị: số lần):", "running XORs seen (value: times):"], { size: 12.5 }); chips("h", st.H, (_, i) => (i === st.at ? (st.c ? "g2!" : "g1!") : "g3"), { size: 13, h: 27 }); }
    if (st.done) ans([`${out} đoạn`, `${outE} stretch${answer === 1 ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
