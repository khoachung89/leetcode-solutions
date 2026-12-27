const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2395, Find Subarrays With Equal Sum. Every pair of neighbours has one sum. Slide along the array and keep the sums in a set: the first sum that is already there gives the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 4, 3, 4, 2]] },
    ex1: { name: ["Không có", "No such pair"], input: [[1, 2, 3, 4, 5]] },
    ex2: { name: ["Có số âm", "With negative numbers"], input: [[6, -1, 3, 5, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(-3, 9))];
  },
  code: [
    "seen = set()",
    "for i in range(1, len(nums)):",
    "    s = nums[i - 1] + nums[i]",
    "    if s in seen:",
    "        return True",
    "    seen.add(s)",
    "return False",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, S = A.slice(1).map((v, i) => v + A[i]); let hit = null; for (let j = 1; j < n - 1 && !hit; j++) for (let i = 0; i < j; i++) if (S[i] === S[j]) { hit = [i, j]; break; }
    const plain = !!hit, cut = S.filter((_, i) => i % 2 === 0), cutOk = new Set(cut).size < cut.length, big = n > 40, two = (i, f) => `${f(A[i])} + ${A[i + 1] < 0 ? `(${f(A[i + 1])})` : f(A[i + 1])}`, pairs = (n - 1) * (n - 2) / 2;
    push(0, ["Hai đoạn dài 2 có tổng bằng nhau?", "Two stretches of length 2 with equal sums?"], ["Mỗi đoạn là hai số <b>đứng cạnh nhau</b>. Hai đoạn phải bắt đầu ở hai vị trí khác nhau, được phép chồng lên nhau.", "Each stretch is two <b>neighbouring</b> numbers. The two must start at different positions, and they may overlap."], { i: -1 });
    push(0, plain ? [`Có: cùng tổng ${num(S[hit[0]])}`, `Yes: both sum to ${numE(S[hit[0]])}`] : ["Không có: false", "No: false"], plain ? [`${two(hit[0], num)} = ${two(hit[1], num)} = <b>${num(S[hit[0]])}</b>${hit[1] - hit[0] === 1 ? ", dùng chung một số ở giữa" : ""}.`, `${two(hit[0], numE)} = ${two(hit[1], numE)} = <b>${numE(S[hit[0]])}</b>${hit[1] - hit[0] === 1 ? ", sharing the number in the middle" : ""}.`] : ["Mọi đoạn đều có tổng khác nhau.", "Every stretch has a different sum."], { i: -1, show: hit || [] });
    push(1, ["Cắt mảng thành từng đôi rời nhau?", "Cut the array into separate pairs?"], plain && !cutOk ? [`Chỉ thấy các tổng ${cut.slice(0, 6).map(num).join(", ")}: không trùng, kết luận false là <b>sai</b>. Cách này bỏ sót các đoạn bắt đầu ở vị trí lẻ.`, `That only sees the sums ${cut.slice(0, 6).map(numE).join(", ")}: no repeat, and answering false is <b>wrong</b>. Stretches starting at odd positions are missed.`] : ["Cách này <b>bỏ sót</b> các đoạn bắt đầu ở vị trí lẻ, nên có mảng sẽ bị trả lời sai. Phải xét mọi vị trí bắt đầu.", "That <b>misses</b> the stretches starting at odd positions, so some arrays get a wrong answer. Every start must be looked at."], { i: -1, cut: true });
    push(1, ["Mỗi vị trí cho một tổng: có tổng nào lặp?", "One sum per position: does any repeat?"], [`Có ${num(n - 1)} tổng. So từng cặp thì tốn O(n²); chỉ cần <b>nhớ các tổng đã gặp</b> trong một tập hợp.`, `There ${n === 2 ? "is 1 sum" : `are ${numE(n - 1)} sums`}. Comparing every pair costs O(n²); it is enough to <b>remember the sums already met</b> in a set.`], { i: -1 });
    const seen = new Map(); let answer = false; for (let i = 1; i < n; i++) { const s = A[i - 1] + A[i], old = seen.get(s); if (old !== undefined) { answer = true; push(2, [`Tổng ${num(s)} đã gặp rồi!`, `The sum ${numE(s)} was met before!`], [`${two(i - 1, num)} = <b>${num(s)}</b> có sẵn trong tập hợp, từ đoạn bắt đầu ở ${old}. Trả về true.`, `${two(i - 1, numE)} = <b>${numE(s)}</b> is already in the set, from the stretch starting at ${old}. Return true.`], { i, upto: i - 1, seen: [...seen.keys()], hit: [old, i - 1], lines: [1, 2, 3, 4] }); break; } seen.set(s, i - 1); if (!big) push(2, [`${two(i - 1, num)} = ${num(s)}: chưa gặp`, `${two(i - 1, numE)} = ${numE(s)}: new`], [`Cất ${num(s)} vào tập hợp rồi đi tiếp.`, `Put ${numE(s)} into the set and move on.`], { i, upto: i - 1, seen: [...seen.keys()], now: s, lines: [1, 2, 3, 5] }); }
    if (big && !answer) push(2, ["Đi hết mảng", "Walk through the array"], ["Không tổng nào lặp lại.", "No sum repeats."], { i: -1, lines: [1, 2, 3, 5] });
    if (answer !== plain) throw new Error("recorded run differs from comparing every pair of sums");
    end(answer ? ["Có hai đoạn cùng tổng: <b>true</b>.", "Two stretches have the same sum: <b>true</b>."] : ["Các tổng đều khác nhau: <b>false</b>.", "All sums are different: <b>false</b>."], ["Mỗi vị trí tra tập hợp một lần: <b>O(n)</b> thời gian, <b>O(n)</b> bộ nhớ.", "One set lookup per position: <b>O(n)</b> time, <b>O(n)</b> memory."], ["Đổi mỗi đoạn thành <b>một con số</b>, bài toán trở thành “có giá trị nào lặp lại không”, như bài 217.", "Turn each stretch into <b>one number</b> and the question becomes “does any value repeat”, as in problem 217."], { i: -1, upto: n - 2, seen: [...seen.keys()], hit: answer ? hit : undefined, show: hit || undefined });
    return { answer, steps, A, S, n };
  },

  draw(st, g, { A, S, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const f = (v) => String(v).replace("-", "−"), win = st.hit ? st.hit : st.show ? st.show : st.cut ? S.map((_, i) => i).filter((i) => i % 2 === 0) : st.i > 0 ? [st.i - 1] : [], lit = (i) => win.includes(i) || win.includes(i - 1), good = st.hit || st.show;
    const upto = st.cut ? n : st.upto ?? (st.show && st.show.length ? n : -1);
    note("al", ["nums", "nums"], { size: 13.5 });
    const R = cells("a", A.map(f), (v, i) => (lit(i) ? (good ? "g2" : st.cut ? "g3" : "g1") : st.i > 0 && i < st.i ? "g0-" : "g0"), { max: 50 });
    y += 2; const ys = y + 34; S.forEach((s, i) => { const x = (R.X(i) + R.X(i + 1)) / 2, w = win.includes(i), vis = st.cut || (st.show && !st.done && st.part === 0) ? w : i <= upto; if (!vis) return; const c = w ? (good ? "g2" : st.cut ? "g3" : "g1") : st.part === 0 ? "line" : "g0"; g.line("l" + i, R.X(i), y - 2, x, ys - 15, { c, w: 2, dim: !w }); g.line("r" + i, R.X(i + 1), y - 2, x, ys - 15, { c, w: 2, dim: !w }); g.box("s" + i, x, ys, R.c - 7, 30, { t: f(s), size: Math.min(16, (R.c - 10) / f(s).length * 1.7), bold: true, r: 8, c, fill: w ? "solid" : "tint", ink: w ? undefined : "ink" }); });
    y = ys + 24; note("sl", st.part === 0 && !(st.show && st.show.length) || st.part === 1 && !st.cut ? [" ", " "] : ["tổng của từng đoạn", "sum of each stretch"], { size: 13.5 });
    if (st.part >= 2) { y += 6; note("tl", ["tập hợp các tổng đã gặp", "set of sums already met"], { size: 13.5 }); const L = st.seen || []; if (L.length) chips("c", L.slice(0, 14).map(f), (v, i) => (st.hit && L[i] === S[st.hit[0]] ? "g2#" : L[i] === st.now ? "g1" : "g0"), { min: 38 }); else y += 40; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
