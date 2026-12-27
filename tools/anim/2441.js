const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2441, Largest Positive Integer That Exists With Its Negative. Put all numbers in a set, so asking whether the opposite number exists takes one lookup. Keep the largest positive number whose opposite is there. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 non-zero numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-1, 1, 10, 6, 7, -7, -12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-1, 2, -3, 3]] },
    ex1: { name: ["Không có cặp nào", "No such pair"], input: [[-10, 8, 6, 7, -2, -3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 7) * (r(0, 1) ? 1 : -1))];
  },
  code: [
    "def findMaxK(nums):",
    "    seen = set(nums)",
    "    best = -1",
    "    for x in nums:",
    "        if x > best and -x in seen:",
    "            best = x",
    "    return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, small = n <= 12, seen = new Set(A), S = []; let best = -1; A.forEach((x, i) => { const old = best, up = x > best, has = up && seen.has(-x); if (has) best = x; S.push({ i, x, up, has, old, best, p: has ? A.indexOf(-x) : -1 }); }); const answer = best;
    let plain = -1; for (const x of A) for (const v of A) if (x > 0 && x + v === 0) plain = Math.max(plain, x); if (plain !== answer) throw new Error("recorded run differs from trying all pairs");
    const top = Math.max(...A), sm = (x) => String(x).replace("-", "−"), pr = answer > 0 ? [A.indexOf(answer), A.indexOf(-answer)] : [], uniq = new Set(A).size;
    push(0, ["Tìm số dương k lớn nhất có cả −k", "Find the largest k that comes with −k"], ["Cả k và <b>số đối</b> của nó đều phải có trong mảng. Không có thì trả về −1.", "Both k and its <b>opposite</b> must be in the array. If there is no such k, return −1."], {});
    push(0, [`Đáp án: ${sm(answer)}`, `The answer: ${sm(answer)}`], answer > 0 ? [`Mảng có cả <b>${answer}</b> và <b>−${answer}</b>, không cặp nào lớn hơn.`, `The array has both <b>${answer}</b> and <b>−${answer}</b>, and no larger pair.`] : ["Không số nào có số đối trong mảng.", "No number has its opposite in the array."], { pr });
    push(1, top > 0 && top !== answer ? [`Lấy luôn số lớn nhất: ${top}?`, `Just take the largest number, ${top}?`] : ["Với mỗi số, dò lại cả mảng?", "Scan the whole array for every number?"], top > 0 && top !== answer ? [`Không được: mảng <b>không có −${top}</b>. Còn dò cả mảng tìm số đối cho từng số thì tốn <b>O(n²)</b>.`, `No: the array has <b>no −${top}</b>. And scanning the whole array for each opposite costs <b>O(n²)</b>.`] : ["Tìm số đối bằng cách dò từ đầu cho từng số thì tốn <b>O(n²)</b>.", "Looking for each opposite from the start again costs <b>O(n²)</b>."], { bad: top > 0 && top !== answer ? A.indexOf(top) : -1 });
    push(1, ["Ý chính: hỏi tập hợp “có −x không?”", "Key idea: ask a set “is −x there?”"], ["Cho mọi số vào một <b>tập hợp</b>. Mỗi câu hỏi chỉ còn là <b>một lần tra</b>.", "Put every number into a <b>set</b>. Each question is then a <b>single lookup</b>."], {});
    push(2, ["Cho mọi số vào tập hợp, best = −1", "Put all numbers in a set, best = −1"], ["Bắt đầu từ −1 thì vừa có sẵn câu trả lời “không có”, vừa <b>tự loại số âm</b>.", "Starting from −1 gives the “none” answer for free and also <b>rules out negatives</b>."], { best: -1, lines: [1, 2] });
    if (small) S.forEach((q) => push(2, q.has ? [`${q.x}: có −${q.x}, best = ${q.x}`, `${q.x}: −${q.x} is there, best = ${q.x}`] : q.up ? [`${q.x}: không có −${q.x}`, `${q.x}: there is no −${q.x}`] : [`${sm(q.x)}: không lớn hơn ${sm(q.old)}, bỏ qua`, `${sm(q.x)}: not above ${sm(q.old)}, skip`], q.has ? [`${q.x} lớn hơn ${sm(q.old)} và có số đối.`, `${q.x} is above ${sm(q.old)} and has its opposite.`] : q.up ? ["Thiếu số đối nên không tính.", "Without its opposite it does not count."] : [q.x < 0 ? "Số âm không thể là k." : "Có số đối đi nữa cũng không tốt hơn.", q.x < 0 ? "A negative number cannot be k." : "Even with its opposite it would be no better."], { i: q.i, p: q.p, up: q.up, has: q.has, x: q.x, best: q.best, lines: q.has ? [3, 4, 5] : [3, 4] })); else push(2, ["Xét từng số", "Check each number"], [`${num(n)} số.`, `${numE(n)} numbers.`], { best: answer, lines: [3, 4, 5] });
    end(answer > 0 ? [`k lớn nhất là <b>${answer}</b>.`, `The largest k is <b>${answer}</b>.`] : ["Không có cặp nào: <b>−1</b>.", "There is no pair: <b>−1</b>."], ["Mỗi số vào tập một lần, tra một lần: thời gian và bộ nhớ <b>O(n)</b>.", "Each number is stored once and looked up once: <b>O(n)</b> time and memory."], ["Cần biết “một giá trị cụ thể đã có chưa”? Dùng <b>tập hợp</b>, như bài 1 Two Sum.", "Need to know whether “a certain value is present”? Use a <b>set</b>, as in problem 1, Two Sum."], { pr, best: answer, lines: [6] });
    return { answer, steps, A, small };
  },

  draw(st, g, { A, small, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); return; }
    const s = (x) => String(x).replace("-", "−"); y += 34; const R = cells("a", A.map(s), (v, i) => ((st.pr || []).includes(i) ? "g2#" : i === st.bad ? "red#" : i === st.i ? (st.has ? "g2#" : "g1#") : i === st.p ? "g2#" : "g0"), { max: 48 });
    const arc = (p, q) => { const u = Math.min(p, q), v = Math.max(p, q); g.line("arc", R.X(u), R.y - 21, R.X(v), R.y - 21, { bend: Math.min(26, 10 + (v - u) * 5), c: "g2", w: 2.6 }); };
    if (st.pr && st.pr.length) arc(...st.pr); else if (st.has) arc(st.i, st.p);
    if (st.best !== undefined && !st.done) { y += 6; if (st.i !== undefined) note("q", st.up ? [`cần −${st.x}: ${st.has ? "có" : "không có"}`, `need −${st.x}: ${st.has ? "found" : "missing"}`] : [`${s(st.x)} không vượt được best`, `${s(st.x)} does not beat best`], { size: 15.5, bold: true, c: st.has ? "g2" : st.up ? "red" : "ink" }); else note("q", " ", { size: 15.5 }); y += 4; g.text("bl", W / 2 - 12, y + 18, "best =", { size: 15.5, a: "end", bold: true, c: "ink" }); g.box("bv", W / 2 + 26, y + 18, 58, 34, { t: s(st.best), size: 18, bold: true, c: "g2", fill: st.has ? "solid" : "tint", ink: st.has ? undefined : "ink", r: 7 }); y += 40; }
    if (st.done) ans(s(answer));
    g.text("floor", 0, y, "");
  },
};
