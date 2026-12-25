const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3101, Count Alternating Subarrays. Count subarrays by where they end. If the alternating run ending here has length L, then exactly L alternating subarrays end here, so just add up the run lengths. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of zeros and ones.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 1, 0, 1, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 1, 1, 1]] },
    ex1: { name: ["Xen kẽ từ đầu tới cuối", "Alternating all the way"], input: [[1, 0, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(0, 1))];
  },
  code: [
    ["tổng = 0,     dài = 0", "total = 0,     run = 0"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    khác số bên trái:   dài += 1,          giống hoặc i = 0:   dài = 1", "    differs from the left:   run += 1,          equal or i = 0:   run = 1"],
    ["    tổng += dài          (số mảng con kết thúc tại i)", "    total += run          (subarrays that end at i)"],
    ["trả về tổng", "return total"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, T = [], Ln = []; let answer = 0, q = 0; for (let i = 0; i < n; i++) { const df = i > 0 && A[i] !== A[i - 1]; q = df ? q + 1 : 1; answer += q; if (sm) { Ln.push(q); T.push({ i, df, q, t: answer }); } }
    push(0, ["Đếm các mảng con xen kẽ", "Count the alternating subarrays"], ["Trong mảng con, <b>hai số kề nhau luôn khác nhau</b>. Một số đứng riêng cũng được tính.", "In such a subarray <b>neighbors always differ</b>. A single number counts too."], {});
    push(0, [`Có ${num(answer)} mảng con`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], ["Cộng theo vị trí kết thúc.", "Added up by where they end."], { L: Ln });
    push(1, ["Kiểm tra từng mảng con?", "Check every subarray?"], ["Có tới <b>5 tỉ</b> mảng con.", "There are up to <b>5 billion</b>."], {});
    push(2, ["Đếm theo chỗ kết thúc", "Count by the end"], ["Nếu đoạn xen kẽ <b>kết thúc ở đây</b> dài L, thì bắt đầu ở <b>chỗ nào trong đó</b> cũng được: đúng L mảng con.", "If the run <b>ending here</b> has length L, <b>any start inside it</b> works: exactly L subarrays."], { L: [], t: 0, lines: [0] });
    T.forEach((t) => push(2, t.df ? [`Khác số bên trái: dài ${num(t.q)}`, `Differs from the left: run ${numE(t.q)}`] : t.i ? ["Giống số bên trái: dài về lại 1", "Same as the left: the run is 1 again"] : ["Số đầu tiên: dài 1", "The first number: run 1"], [`Thêm <b>${num(t.q)}</b> mảng con kết thúc ở vị trí ${t.i}. Tổng ${num(t.t)}.`, `<b>${numE(t.q)}</b> more end at place ${t.i}. Total ${numE(t.t)}.`], { ...t, L: Ln.slice(0, t.i + 1), lines: [1, 2, 3] })); if (!sm) push(2, ["Mỗi vị trí một phép cộng", "One addition per place"], ["Chỉ cần nhớ độ dài đoạn hiện tại.", "Just remember the current run length."], { lines: [1, 2, 3] });
    end([`Có <b>${num(answer)}</b> mảng con xen kẽ.`, `<b>${numE(answer)}</b> alternating subarray${es(answer)}.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đếm mảng con? Hỏi <b>mỗi vị trí kết thúc</b> góp bao nhiêu.", "Counting subarrays? Ask how many <b>end at each place</b>."], { L: Ln, t: answer, lines: [4] });
    return { answer, steps, A, n, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const inn = (i) => st.q && i <= st.i && i > st.i - st.q, X = cells("a", A, (v, i) => (v ? "g1" : "g0") + (st.q ? (i === st.i ? "!" : inn(i) ? "" : "-") : ""), { max: 42, h: 36 }); if (st.q) { note("sn", ["các mảng con kết thúc ở đây:", "subarrays that end here:"], { size: 13 }); for (let z = 0; z < st.q; z++) { const a = st.i - z; g.box("s" + z, (X.X(a) + X.X(st.i)) / 2, y + 7, X.X(st.i) - X.X(a) + X.c - 2, 11, { t: "", r: 4, ...look("g2") }); y += 15; } y += 4; } if (st.L) { note("ln", ["độ dài đoạn kết thúc ở mỗi chỗ:", "run length ending at each place:"], { size: 13 }); cells("l", A.map((_, i) => (i < st.L.length ? st.L[i] : "")), (v, i) => (v === "" ? "-" : i === st.i ? "g2!" : "g2"), { max: 42, h: 28, idx: false, size: 15 }); } if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g4"); }
    if (st.done) ans([`${out} mảng con`, `${outE} subarrays`]);
    g.text("floor", 0, y, "");
  },
};
