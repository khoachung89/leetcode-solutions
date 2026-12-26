const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3731, Find Missing Elements. Put the numbers in a set, walk from the smallest to the largest and keep every value that is not in the set; the walk is in order, so the result is sorted by itself. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 3 to 6 different numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 3, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 2, 5]] },
    ex1: { name: ["Không thiếu số nào", "Nothing is missing"], input: [[7, 8, 6, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const lo = r(1, 6), pool = arr(8, (i) => lo + i).sort(() => Math.random() - .5); return [pool.slice(0, r(3, 6))];
  },
  code: [
    "present = set(nums)",
    "missing = []",
    "for x in range(min(nums), max(nums) + 1):",
    "    if x not in present:",
    "        missing.append(x)",
    "return missing",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, lo = Math.min(...A), hi = Math.max(...A), has = new Set(A), answer = [], S = [];
    for (let x = lo; x <= hi; x++) { const miss = !has.has(x); if (miss) answer.push(x); S.push({ x, miss, got: [...answer] }); }
    const sorted = [...A].sort((a, b) => a - b), other = []; for (let i = 1; i < n; i++) for (let x = sorted[i - 1] + 1; x < sorted[i]; x++) other.push(x); if (String(other) !== String(answer)) throw new Error("recorded run differs from filling the gaps of the sorted array");
    const span = hi - lo + 1, k = answer.length, list = answer.slice(0, 12).join(", ") + (k > 12 ? ", …" : "");
    push(0, ["Những số nào bị thiếu ở giữa?", "Which numbers in between are missing?"], ["Xét từ số <b>nhỏ nhất</b> tới số <b>lớn nhất</b> của mảng. Liệt kê các số không có mặt, từ nhỏ tới lớn.", "Look from the <b>smallest</b> to the <b>largest</b> number of the array. List the ones that are absent, in increasing order."]);
    push(0, k ? [`Thiếu ${k} số: ${list}`, `${k} missing: ${list}`] : ["Không thiếu số nào", "Nothing is missing"], [`Mảng trải từ ${lo} tới ${hi}, có ${n} trên ${span} số.`, `The array runs from ${lo} to ${hi} and holds ${n} of those ${span} numbers.`], { line: 1, upto: hi, got: answer });
    push(1, [`Dò cả mảng cho từng số: ${span} × ${n}`, `Search the array for each: ${span} × ${n}`], [`Có thể tốn tới <b>${num(span * n)} lần so sánh</b>, vì cùng một câu hỏi "có trong mảng không?" cứ lặp lại.`, `Up to <b>${numE(span * n)} comparisons</b>, because the same question "is it in the array?" keeps coming back.`]);
    push(1, ["Dùng tập hợp, và chỉ xét đúng khoảng", "Use a set, and stay inside the range"], [lo > 1 ? `Tập hợp trả lời "có hay không" ngay lập tức. Nhớ bắt đầu từ ${lo}: số ${lo - 1} cũng vắng mặt nhưng <b>nằm ngoài khoảng</b>.` : `Tập hợp trả lời "có hay không" ngay lập tức. Nhớ dừng ở ${hi}: số ${hi + 1} cũng vắng mặt nhưng <b>nằm ngoài khoảng</b>.`, lo > 1 ? `A set answers "is it there?" at once. Start at ${lo}: ${lo - 1} is absent too, but <b>outside the range</b>.` : `A set answers "is it there?" at once. Stop at ${hi}: ${hi + 1} is absent too, but <b>outside the range</b>.`], { line: 1, upto: lo - 1, out: lo > 1 ? lo - 1 : hi + 1 });
    push(2, ["Đưa mọi số vào tập hợp", "Put every number in the set"], [`Rồi đi từ ${lo} tới ${hi}, hỏi từng số một.`, `Then walk from ${lo} to ${hi}, asking about each number.`], { line: 1, upto: lo - 1, got: [], set: 1, lines: [0, 1] });
    if (span <= 14) S.forEach((q) => push(2, q.miss ? [`${q.x} không có: ghi lại`, `${q.x} is absent: keep it`] : [`${q.x} có rồi: đi tiếp`, `${q.x} is there: move on`], q.miss ? [`Đang có: <b>${q.got.join(", ")}</b>. Đi theo thứ tự nên danh sách tự tăng dần.`, `So far: <b>${q.got.join(", ")}</b>. Walking in order keeps the list sorted.`] : ["Không cần ghi gì.", "Nothing to write down."], { line: 1, upto: q.x, at: q.x, got: q.got, lines: q.miss ? [2, 3, 4] : [2, 3] })); else push(2, [`Đi hết từ ${lo} tới ${hi}`, `Walk all the way from ${lo} to ${hi}`], [`Hỏi ${span} số, ghi lại <b>${k}</b> số vắng mặt.`, `${span} questions, <b>${k}</b> absent numbers kept.`], { line: 1, upto: hi, got: answer, lines: [2, 3, 4] });
    end(k ? [`Các số thiếu: <b>${list}</b>.`, `The missing numbers: <b>${list}</b>.`] : ["Khoảng này đủ cả: danh sách <b>rỗng</b>.", "The range is complete: an <b>empty</b> list."], [`Lập tập hợp rồi đi hết khoảng: <b>O(n + khoảng)</b>. Ở đây là ${n} + ${span} thao tác.`, `Build the set, then walk the range: <b>O(n + range)</b>. Here ${n} + ${span} operations.`], ["Cứ phải hỏi \"có trong mảng không?\" nhiều lần thì dùng <b>tập hợp</b>. Họ hàng: 268, 448.", "Asking \"is it in the array?\" again and again calls for a <b>set</b>. Relatives: 268 and 448."], { line: 1, upto: hi, got: answer, lines: [5] });
    return { answer, steps, A, lo, hi };
  },

  draw(st, g, { A, lo, hi, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const has = new Set(A), from = Math.max(1, lo - 2), to = hi + 1, per = to - from + 1 <= 11 ? to - from + 1 : 10, rows = [];
    for (let x = from; x <= to; x++) { if ((x - from) % per === 0) rows.push([]); rows.at(-1).push(x); }
    note("h1", ["mảng", "array"], { size: 13.5, c: "soft" }); cells("a", A, (v) => (v === st.at ? "g1#" : "g0"), { idx: false, max: 50 }); y += 8;
    if (st.line) { note("h2", ["đi từ nhỏ nhất tới lớn nhất", "walk from smallest to largest"], { size: 13.5, c: "soft" }); table("r", rows, (v) => (v === st.out ? "red~" : v < lo || v > hi ? "line-~" : v > st.upto ? "line" : has.has(v) ? (v === st.at ? "g1#" : "g0") : v === st.at ? "g2#!" : "g2#"), { max: 44, h: 38 }); y += 6; }
    if (st.got && !st.done) { note("h3", ["danh sách số thiếu", "missing numbers"], { size: 13.5, c: "soft" }); if (st.got.length) chips("m", st.got, () => "g2"); else { note("e", ["(chưa có)", "(none yet)"], { size: 14 }); y += 14; } }
    if (st.done) ans(answer.length ? (answer.length > 12 ? answer.slice(0, 12).join(", ") + ", …" : answer.join(", ")) : ["rỗng", "empty"]);
    g.text("floor", 0, y, "");
  },
};
