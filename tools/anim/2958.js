const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2958, Length of Longest Subarray With at Most K Frequency. When the window takes a new number, only that number's count can pass k. So drop numbers from the left until its count is back to k, and remember the widest window. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 1, 2, 3, 3], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 1, 2, 3, 1, 2], 2] },
    ex1: { name: ["Mọi số giống nhau", "Every number the same"], input: [[5, 5, 5, 5, 5, 5], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => r(1, 4)), r(1, 2)];
  },
  code: [
    ["lần = bảng đếm rỗng,     trái = 0,     dài nhất = 0", "count = empty table,     left = 0,     longest = 0"],
    ["với mỗi đầu phải r:", "for each right end r:"],
    ["    lần[nums[r]] += 1", "    count[nums[r]] += 1"],
    ["    chừng nào lần[nums[r]] > k:   lần[nums[trái]] −= 1,   trái += 1", "    while count[nums[r]] > k:   count[nums[left]] −= 1,   left += 1"],
    ["    dài nhất = max(dài nhất, r − trái + 1)", "    longest = max(longest, r − left + 1)"],
    ["trả về dài nhất", "return longest"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 12 && A.every((v) => v < 10000), M = new Map(), T = []; let l = 0, answer = 0, B = null; for (let q = 0; q < n; q++) { M.set(A[q], (M.get(A[q]) || 0) + 1); const f = l; while (M.get(A[q]) > k) { M.set(A[l], M.get(A[l]) - 1); l++; } const up = q - l + 1 > answer; if (up) { answer = q - l + 1; B = [l, q]; } if (sm) T.push({ r: q, l, f, up, C: [...M].filter((z) => z[1]), m: answer }); }
    push(0, [`Không số nào gặp quá ${num(k)} lần`, `No number more than ${numE(k)} time${es(k)}`], ["Tìm đoạn liền <b>dài nhất</b> như vậy.", "Find the <b>longest</b> such block."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest has ${numE(answer)}`], ["Đoạn xanh lá.", "The green block."], { B });
    push(1, ["Thử mọi đoạn?", "Try every block?"], ["Mỗi đầu trái lại đếm từ đầu: <b>O(n²)</b>.", "Counting again from each start: <b>O(n²)</b>."], {});
    push(2, ["Chỉ số vừa thêm mới có thể phạm luật", "Only the new number can break the rule"], ["Bỏ bớt bên trái tới khi <b>số ấy</b> về lại k lần. Các số khác không cần xem.", "Drop from the left until <b>that number</b> is back to k. No need to check the others."], { lines: [0] });
    T.forEach((t) => push(2, t.l > t.f ? [`Thêm ${A[t.r]}: quá ${k} lần`, `Add ${A[t.r]}: more than ${k}`] : [`Thêm ${A[t.r]}: vẫn hợp lệ`, `Add ${A[t.r]}: still fine`], t.l > t.f ? [`Bỏ ${A.slice(t.f, t.l).join(", ")} ở bên trái. Cửa sổ dài <b>${t.r - t.l + 1}</b>.`, `Drop ${A.slice(t.f, t.l).join(", ")} on the left. The window has length <b>${t.r - t.l + 1}</b>.`] : [`Cửa sổ dài <b>${t.r - t.l + 1}</b>${t.up ? ", dài nhất đến giờ" : ""}.`, `The window has length <b>${t.r - t.l + 1}</b>${t.up ? ", the longest so far" : ""}.`], { ...t, on: true, lines: t.l > t.f ? [1, 2, 3, 4] : [1, 2, 4] })); if (!sm) push(2, ["Hai mép cửa sổ chỉ tiến", "Both edges only advance"], ["Mỗi số vào và ra nhiều nhất một lần.", "Each number enters and leaves at most once."], { lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi số vào ra một lần: <b>O(n)</b>.", "Each number in and out once: <b>O(n)</b>."], ["Đoạn con của đoạn hợp lệ cũng <b>hợp lệ</b>? Dùng cửa sổ trượt.", "If every part of a valid block is <b>valid</b>, use a sliding window."], { B, lines: [5] });
    return { answer, steps, A, k, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const C = cells("a", A, (v, i) => (st.B ? (i >= st.B[0] && i <= st.B[1] ? "g2!" : "-") : st.on ? (i > st.r ? "" : i >= st.l ? (i === st.r ? "g1!" : "g0") : i >= st.f ? "red" : "-") : ""), { max: 46 }); if (st.on) { g.line("w", C.X(st.l) - C.c / 2 + 3, y + 3, C.X(st.r) + C.c / 2 - 3, y + 3, { c: "g0", w: 3.4 }); y += 14; note("cn", ["số lần trong cửa sổ:", "counts inside the window:"], { size: 13 }); chips("c", st.C.map((q) => `${q[0]}: ${q[1]}`), (_, i) => (st.C[i][0] === A[st.r] ? "g1!" : "g0"), { size: 14, min: 44 }); } }
    chips("z", [[`k = ${k}`, `k = ${k}`], ...(st.on ? [[`dài nhất: ${st.m}`, `longest: ${st.m}`]] : [])], (_, i) => (i ? "g2" : "soft"), { size: 13 });
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
