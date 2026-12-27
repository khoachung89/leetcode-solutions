const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2465, Number of Distinct Averages. After sorting, each round removes one number from each end. Two averages are equal exactly when the two sums are equal, so a set of sums gives the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 4, 0, 3, 5, 9, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 1, 4, 0, 3, 5]] },
    ex1: { name: ["Mỗi cặp một trung bình khác", "Every pair differs"], input: [[0, 1, 2, 4, 8, 16]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(2, 5), () => r(0, 12))];
  },
  code: [
    "def distinctAverages(nums):",
    "    nums.sort()",
    "    sums = set()",
    "    i, j = 0, len(nums) - 1",
    "    while i < j:",
    "        sums.add(nums[i] + nums[j])",
    "        i += 1",
    "        j -= 1",
    "    return len(sums)",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, small = n <= 14, ord = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), B = ord.map((i) => A[i]), set = [], S = [];
    for (let i = 0, j = n - 1; i < j; i++, j--) { const s = B[i] + B[j], fresh = !set.includes(s); if (fresh) set.push(s); S.push({ i, j, s, fresh, set: [...set] }); } const answer = set.length;
    const rest = [...A], av = new Set(); while (rest.length) { const lo = Math.min(...rest); rest.splice(rest.indexOf(lo), 1); const hi = Math.max(...rest); rest.splice(rest.indexOf(hi), 1); av.add((lo + hi) / 2); } if (av.size !== answer) throw new Error("recorded run differs from the plain simulation");
    const m = n / 2, hv = (s) => String(s / 2).replace(".", ","), he = (s) => String(s / 2);
    push(0, ["Mỗi lượt rút số nhỏ nhất và số lớn nhất", "Each round removes the smallest and the largest"], ["Ghi lại <b>trung bình</b> của hai số đó, làm tới khi hết số. Có bao nhiêu trung bình <b>khác nhau</b>?", "Write down the <b>average</b> of the two, until nothing is left. How many <b>different</b> averages are there?"], { raw: 1 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`${m} lượt cho các trung bình ${S.slice(0, 8).map((q) => hv(q.s)).join("; ")}: có <b>${answer}</b> giá trị khác nhau.`, `${m} round${es(m)} give the averages ${S.slice(0, 8).map((q) => he(q.s)).join(", ")}: <b>${answer}</b> different value${es(answer)}.`], { raw: 1, avs: S.map((q) => q.s) });
    push(1, ["Tìm rồi xóa ở mỗi lượt?", "Search and delete in every round?"], [`Lượt nào cũng dò lại cả mảng để tìm số nhỏ nhất và lớn nhất: <b>O(n²)</b>. Cũng đừng trả về số lượt (${m}), vì trung bình có thể <b>trùng nhau</b>.`, `Every round scans the whole array again for its smallest and largest: <b>O(n²)</b>. And do not return the number of rounds (${m}), because averages can <b>repeat</b>.`], { raw: 1, ends: [ord[0], ord[n - 1]] });
    push(1, ["Ý chính: chỉ cần so các tổng", "Key idea: comparing the sums is enough"], ["Trung bình = tổng : 2, nên hai trung bình bằng nhau <b>đúng khi</b> hai tổng bằng nhau. Lưu tổng là số nguyên, khỏi so số thực.", "Average = sum / 2, so two averages are equal <b>exactly when</b> the sums are. Sums are whole numbers, so no floats to compare."], { raw: 1 });
    push(2, ["Sắp xếp trước", "Sort first"], ["Giờ số nhỏ nhất luôn ở <b>đầu trái</b>, số lớn nhất luôn ở <b>đầu phải</b>.", "Now the smallest is always at the <b>left end</b> and the largest at the <b>right end</b>."], { i: 0, j: n - 1, free: 1, set: [], lines: [1, 2, 3] });
    if (small) S.forEach((q) => push(2, [`${B[q.i]} + ${B[q.j]} = ${q.s}: ${q.fresh ? "tổng mới" : "đã có rồi"}`, `${B[q.i]} + ${B[q.j]} = ${q.s}: ${q.fresh ? "a new sum" : "seen before"}`], [`Trung bình là ${hv(q.s)}. ${q.fresh ? `Tập hợp giờ có <b>${q.set.length}</b> tổng.` : `Tập hợp <b>không đổi</b>.`}`, `The average is ${he(q.s)}. ${q.fresh ? `The set now holds <b>${q.set.length}</b> sum${es(q.set.length)}.` : `The set <b>does not change</b>.`}`], { i: q.i, j: q.j, set: q.set, q, lines: [5, 6, 7] })); else push(2, ["Hai con trỏ đi vào giữa", "Two pointers move inwards"], [`${m} cặp.`, `${m} pairs.`], { set: [], i: 0, j: n - 1, lines: [5, 6, 7] });
    end([`Có <b>${answer}</b> trung bình khác nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> different average${es(answer)}.`], ["Sắp xếp <b>O(n log n)</b>, sau đó đi một lượt.", "Sorting takes <b>O(n log n)</b>, then one pass."], ["Cứ phải lấy số nhỏ nhất và lớn nhất? <b>Sắp xếp rồi dùng hai con trỏ</b>. Khi so trung bình, hãy so tổng.", "Taking the smallest and largest again and again? <b>Sort, then use two pointers</b>. To compare averages, compare sums."], { i: m, j: m - 1, set, lines: [8] });
    return { answer, steps, A, n, ord, small };
  },

  draw(st, g, { A, n, ord, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); return; }
    const c = Math.min(48, (W - 12) / n), cy = y + 60, X = (p) => W / 2 + (p - (n - 1) / 2) * c, sz = Math.min(18, (c - 6) / 2 * 1.75);
    A.forEach((v, i) => { const p = st.raw ? i : ord.indexOf(i), now = !st.raw && !st.free && !st.done && (p === st.i || p === st.j), gone = !st.raw && (p < st.i || p > st.j), e = (st.ends || []).includes(i); g.box("a" + i, X(p), cy, c - 4, 38, { t: String(v), size: sz, bold: true, r: 7, c: now ? "g1" : e ? "red" : gone ? "line" : "g0", ink: now ? undefined : "ink", fill: now ? "solid" : gone ? "pane" : "tint" }); });
    if (!st.raw && !st.done) { g.text("pi", X(st.i), cy + 32, "i", { size: 15, bold: true, c: "g1" }); g.text("pj", X(st.j), cy + 32, "j", { size: 15, bold: true, c: "g1" }); }
    if (st.q) { g.line("arc", X(st.i), cy - 21, X(st.j), cy - 21, { bend: 16, c: "g1", w: 2.4 }); g.text("sm", W / 2, cy - 48, `${st.q.s}`, { size: 17, bold: true, c: "g1" }); }
    y = cy + 48;
    if (!st.raw) { note("sl", st.set.length ? ["tập các tổng", "set of sums"] : ["tập các tổng: rỗng", "set of sums: empty"], { size: 14 }); if (st.set.length) chips("s", st.set, (v) => (st.q && v === st.q.s ? (st.q.fresh ? "g2#" : "g3!") : "g2"), { min: 38 }); }
    if (st.avs) { note("al", ["trung bình của từng lượt", "the average of each round"], { size: 14 }); chips("v", st.avs.map((v) => g.t([String(v / 2).replace(".", ","), String(v / 2)])), (v, i) => (st.avs.indexOf(st.avs[i]) === i ? "g2#" : "line"), { min: 42 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
