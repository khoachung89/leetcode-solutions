const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2799, Count Complete Subarrays in an Array. For each right end, the good starting places form a block at the left edge that only grows. Shrink the window until it just loses a value; every place already passed is a valid start. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with few different values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 3, 2, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 3, 1, 2, 2]] },
    ex1: { name: ["Chỉ một giá trị", "A single value"], input: [[5, 5, 5, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 3))];
  },
  code: [
    ["cần = số giá trị khác nhau của cả mảng", "need = number of different values in the whole array"],
    ["trái = 0,     kết quả = 0", "left = 0,     result = 0"],
    ["với mỗi phải:     thêm nums[phải] vào cửa sổ", "for each right:     add nums[right] to the window"],
    ["    chừng nào cửa sổ còn đủ mọi giá trị:   bỏ nums[trái],     trái += 1", "    while the window still has every value:   drop nums[left],     left += 1"],
    ["    kết quả += trái          (điểm đầu 0 … trái − 1 đều được)", "    result += left          (starts 0 … left − 1 all work)"],
    ["trả về kết quả", "return result"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, need = new Set(A).size, C = new Map(), T = []; let l = 0, h = 0, c = 0; for (let q = 0; q < n; q++) { C.set(A[q], (C.get(A[q]) || 0) + 1); if (C.get(A[q]) === 1) h++; const o = l; while (h === need) { const v = A[l]; C.set(v, C.get(v) - 1); if (!C.get(v)) h--; l++; } c += l; if (sm) T.push({ q, l, o, h, c }); } const answer = c;
    push(0, ["Đếm đoạn chứa đủ mọi giá trị", "Count stretches holding every value"], [`Cả mảng có <b>${num(need)}</b> giá trị khác nhau. Đoạn đầy đủ phải có đủ cả ${num(need)}.`, `The array has <b>${numE(need)}</b> different value${es(need)}. A complete stretch has them all.`], {});
    push(0, [`Có ${num(answer)} đoạn đầy đủ`, `There ${answer === 1 ? "is 1 complete stretch" : `are ${numE(answer)} complete stretches`}`], ["Đếm theo điểm cuối của đoạn.", "Counted by where they end."], {});
    push(1, ["Thử mọi cặp đầu, cuối?", "Try every start and end?"], ["<b>O(n²)</b>. Chạy được với 1.000 số, nhưng làm lại rất nhiều việc.", "<b>O(n²)</b>. Fine for 1,000 numbers, but it repeats a lot of work."], {});
    push(2, ["Thêm số bên trái không làm hỏng", "Adding on the left never hurts"], ["Đoạn đã đủ thì kéo dài sang trái <b>vẫn đủ</b>. Vậy các điểm đầu hợp lệ là 0, 1, …, tới một ranh giới.", "A complete stretch made longer on the left <b>stays complete</b>. So valid starts are 0, 1, …, up to a border."], { lines: [0, 1] });
    T.forEach((t) => push(2, [`Kết thúc ở vị trí ${t.q}: ${t.l} đoạn`, `Ending at place ${t.q}: ${t.l} stretch${t.l === 1 ? "" : "es"}`], t.l > t.o ? [`Bỏ được <b>${t.l - t.o}</b> số bên trái rồi mới thiếu. Điểm đầu ${t.l > 1 ? `0 … ${t.l - 1}` : "0"} đều được.`, `<b>${t.l - t.o}</b> number${es(t.l - t.o)} dropped on the left before a value is lost. Start${t.l > 1 ? `s 0 … ${t.l - 1} all work` : " 0 works"}.`] : t.l ? [`Cửa sổ vẫn thiếu, ranh giới giữ nguyên: thêm <b>${t.l}</b> đoạn.`, `Still one value short, the border stays: <b>${t.l}</b> more.`] : ["Chưa đủ mọi giá trị.", "Not every value has appeared yet."], { ...t, on: true, lines: t.l > t.o ? [2, 3, 4] : [2, 4] })); if (!sm) push(2, ["Trượt cửa sổ hết mảng", "Slide across the array"], ["Ranh giới chỉ đi sang phải.", "The border only moves right."], { lines: [2, 3, 4] });
    end([`Có <b>${num(answer)}</b> đoạn.`, `<b>${numE(answer)}</b> stretch${answer === 1 ? "" : "es"}.`], ["Mỗi vị trí vào ra một lần: <b>O(n)</b>.", "Each place enters and leaves once: <b>O(n)</b>."], ["Đếm đoạn có <b>ít nhất</b> một thứ gì đó? Co đến khi vừa hỏng, rồi cộng điểm trái.", "Counting stretches with <b>at least</b> something? Shrink until it just breaks, then add left."], { lines: [5] });
    return { answer, steps, A, sm, V: [...new Set(A)].sort((a, b) => a - b), need, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { A, sm, V, need, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const col = (v) => "g" + ([0, 1, 3, 4, 2][V.indexOf(v) % 5]), C = cells("a", A, (v, i) => (st.on ? (i > st.q ? "-" : i < st.l ? "g2" : col(v) + (i === st.q ? "!" : "")) : col(v)), { max: 46 }); if (st.on) { if (st.l) g.line("s", C.X(0) - C.c / 2 + 3, y + 2, C.X(st.l - 1) + C.c / 2 - 3, y + 2, { c: "g2", w: 3.4 }); if (st.l <= st.q) g.line("w", C.X(st.l) - C.c / 2 + 3, y + 2, C.X(st.q) + C.c / 2 - 3, y + 2, { c: "soft", w: 3.4 }); y += 10; note("nn", ["vạch lục: điểm đầu được; vạch xám: cửa sổ", "green line: valid starts; grey line: window"], { size: 12.5 }); chips("z", [[`có ${st.h} / ${need} giá trị`, `${st.h} / ${need} values`], [`+${st.l}`, `+${st.l}`], [`tổng: ${st.c}`, `total: ${st.c}`]], (_, i) => ["soft", "g2", "g3"][i], { size: 13 }); } }
    if (st.done) ans([`${out} đoạn`, `${outE} stretch${one ? "" : "es"}`]);
    g.text("floor", 0, y, "");
  },
};
