const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3349, Adjacent Increasing Subarrays Detection I. Cut the array into strictly rising runs. Two neighbouring stretches of length k exist if one run is at least 2k long, or two runs in a row are both at least k long. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 6 to 10 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 7, 8, 9, 2, 3, 4, 3, 1], 3] },
    ex1: { name: ["Nằm gọn trong một đoạn", "Inside one run"], input: [[6, 1, 3, 4, 8, 2], 2] },
    ex2: { name: ["Không có", "None"], input: [[1, 2, 3, 4, 4, 4, 4, 5, 6, 7], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(6, 10), A = [r(1, 5)]; while (A.length < n) { const p = A.at(-1); A.push(p < 11 && r(0, 9) < 7 ? p + r(1, 2) : r(1, p)); } return [A, r(2, 3)];
  },
  code: [
    "prev, cur = 0, 0",
    "for i, x in enumerate(nums):",
    "    if i > 0 and x > nums[i - 1]:",
    "        cur += 1",
    "    else:",
    "        prev, cur = cur, 1",
    "    if cur >= 2 * k or min(prev, cur) >= k:",
    "        return True",
    "return False",
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, rise = (a) => { for (let i = a + 1; i < a + k; i++) if (A[i] <= A[i - 1]) return false; return true; }; let first = -1, longest = 1, c0 = 1; for (let a = 0; a + 2 * k <= n; a++) if (rise(a) && rise(a + k)) { first = a; break; }
    for (let i = 1; i < n; i++) { c0 = A[i] > A[i - 1] ? c0 + 1 : 1; longest = Math.max(longest, c0); }
    let prev = 0, cur = 0, answer = false, hit = -1;
    push(0, [`Hai đoạn tăng dài ${k}, nằm sát nhau`, `Two rising stretches of ${k}, side by side`], [`Cần hai đoạn liền kề, mỗi đoạn đúng <b>${k}</b> số và <b>tăng ngặt</b>. Đoạn sau bắt đầu ngay khi đoạn trước kết thúc.`, `We need two neighbours of exactly <b>${k}</b> number${es(k)}, each <b>strictly rising</b>. The second starts right where the first ends.`]);
    push(0, first >= 0 ? ["Có: true", "Yes: true"] : ["Không có: false", "No: false"], first >= 0 ? [`[${A.slice(first, first + k).join(", ")}] và [${A.slice(first + k, first + 2 * k).join(", ")}].`, `[${A.slice(first, first + k).join(", ")}] and [${A.slice(first + k, first + 2 * k).join(", ")}].`] : ["Không có hai đoạn nào như vậy.", "There is no such pair."], { w: first });
    push(1, longest >= 2 * k ? [`Đoạn tăng dài nhất có ${longest} số: đủ`, `The longest run has ${longest}: enough`] : [`Đoạn tăng dài nhất có ${longest} số, dưới ${2 * k}`, `The longest run has ${longest}, below ${2 * k}`], longest >= 2 * k ? [`Từ ${2 * k} số trở lên thì cắt đôi được. Nhưng chỉ nhìn đoạn dài nhất là <b>chưa đủ</b>: hai đoạn còn có thể thuộc hai đoạn tăng khác nhau.`, `With ${2 * k} or more it splits in two. But the longest run alone is <b>not the whole story</b>: the pair may also come from two different runs.`] : [`Kết luận luôn là không có? ${first >= 0 ? "<b>Sai</b>" : "<b>Vội quá</b>"}: hai đoạn có thể thuộc <b>hai đoạn tăng khác nhau</b> đứng cạnh nhau.`, `So the answer is no? ${first >= 0 ? "<b>Wrong</b>" : "<b>Too hasty</b>"}: the two may come from <b>two different runs</b> next to each other.`]);
    push(1, ["Chỉ có hai khả năng", "There are only two cases"], [`Cùng một đoạn tăng: nó dài ít nhất <b>${2 * k}</b>. Hoặc vắt qua chỗ gãy: đoạn trước và đoạn này đều dài ít nhất <b>${k}</b>.`, `Same run: it is at least <b>${2 * k}</b> long. Or across a break: the run before and this one are both at least <b>${k}</b> long.`]);
    push(2, ["Nhớ hai độ dài: prev và cur", "Keep two lengths: prev and cur"], ["<b>cur</b> là đoạn tăng đang đi, <b>prev</b> là đoạn ngay trước nó.", "<b>cur</b> is the run we are in, <b>prev</b> is the one just before."], { i: -1, p: 0, c: 0, lines: [0] });
    for (let i = 0; i < n; i++) { const up = i > 0 && A[i] > A[i - 1]; if (up) cur++; else { prev = cur; cur = 1; } const a = cur >= 2 * k, b = Math.min(prev, cur) >= k;
    push(2, i === 0 ? [`Bắt đầu từ ${num(A[0])}: cur = 1`, `Start at ${num(A[0])}: cur = 1`] : up ? [`${num(A[i])} > ${num(A[i - 1])}: cur = ${cur}`, `${num(A[i])} > ${num(A[i - 1])}: cur = ${cur}`] : [`${num(A[i])} ≤ ${num(A[i - 1])}: gãy, sang đoạn mới`, `${num(A[i])} ≤ ${num(A[i - 1])}: a break, new run`], a ? [`cur ≥ ${2 * k}: cắt đôi đoạn này là <b>xong</b>.`, `cur ≥ ${2 * k}: split this run in two, <b>done</b>.`] : b ? [`prev = ${prev} và cur = ${cur} đều ≥ ${k}: <b>xong</b>.`, `prev = ${prev} and cur = ${cur} are both ≥ ${k}: <b>done</b>.`] : up || !i ? ["Chưa đủ, đi tiếp.", "Not enough yet, go on."] : [`Đoạn vừa xong thành prev = ${prev}.`, `The finished run becomes prev = ${prev}.`], { i, p: prev, c: cur, a, b, lines: up ? [2, 3, 6, ...(a || b ? [7] : [])] : [4, 5, 6, ...(a || b ? [7] : [])] }); if (a || b) { answer = true; hit = i - 2 * k + 1; break; } }
    if (!answer) push(2, ["Hết mảng mà chưa gặp", "The array ends without a match"], ["Không lúc nào thỏa một trong hai điều kiện.", "Neither condition ever held."], { i: n - 1, p: prev, c: cur, lines: [8] });
    if (answer !== first >= 0) throw new Error("differs from brute force");
    end(answer ? ["Có hai đoạn như vậy: <b>true</b>.", "Such a pair exists: <b>true</b>."] : ["Không có hai đoạn nào: <b>false</b>.", "No such pair: <b>false</b>."], ["Một lượt duyệt, hai con số: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ. Thử từng chỗ bắt đầu thì mất O(n·k).", "One pass and two numbers: <b>O(n)</b> time, <b>O(1)</b> memory. Testing every start would be O(n·k)."], ["Hỏi về đoạn tăng? <b>Cắt mảng tại các chỗ gãy</b> rồi chỉ làm việc với độ dài. Bài 3350 dùng lại y hệt.", "A question about rising stretches? <b>Cut at the breaks</b> and work with lengths only. Problem 3350 reuses this."], { w: hit, lines: answer ? [7] : [8] });
    return { answer, steps, A, k };
  },

  draw(st, g, { A, k, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const run = st.i >= 0, a0 = run ? st.i - st.c + 1 : 0, w = st.w ?? -1;
    bars("b", A, 96, (v, i) => (w >= 0 ? (i >= w && i < w + k ? "g2#" : i >= w + k && i < w + 2 * k ? "g3#" : "line") : run ? (i > st.i ? "line" : i >= a0 ? "g0#" : i >= a0 - st.p ? "g1#" : "soft") : "soft"), { max: 44 });
    if (st.p !== undefined) { y += 6; const m = Math.min(150, W / 2 - 10); [["prev", st.p, "g1", -1], ["cur", st.c, "g0", 1]].forEach(([t, v, c, s]) => g.box(t, W / 2 + s * (m / 2 + 4), y + 18, m, 32, { t: `${t} = ${v}`, size: 16, bold: true, c, fill: "tint", ink: "ink", r: 8 })); y += 44;
    chips("q", [`cur ≥ ${2 * k}`, ["cả hai ≥ " + k, "both ≥ " + k]], (v, i) => ((i ? st.b : st.a) ? "g2#" : "line"), { size: 15, min: 110 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
