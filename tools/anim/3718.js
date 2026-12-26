const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3718, Smallest Missing Multiple of K. Put the numbers in a set and try k, 2k, 3k and so on until one is not in the set. With n numbers, one of the first n + 1 multiples must be missing, so the walk is short. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 7 numbers and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 8, 4, 3, 10], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 2, 3, 4, 6], 2] },
    ex1: { name: ["Thiếu ngay bội đầu tiên", "The very first multiple is missing"], input: [[1, 4, 7, 10, 15], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 5); return [arr(r(4, 7), () => (Math.random() < .75 ? k * r(1, 5) : r(1, 20))), k];
  },
  code: [
    "seen = set(nums)",
    "m = k",
    "while m in seen:",
    "    m += k",
    "return m",
  ],

  record([A, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, seen = new Set(A), S = []; let m = k; while (seen.has(m)) { S.push({ m, hit: true }); m += k; } S.push({ m, hit: false });
    const answer = m; let other = 0; for (let t = n + 1; t >= 1; t--) if (!A.includes(t * k)) other = t * k; if (answer !== other) throw new Error("recorded run differs from checking the first n + 1 multiples");
    const mult = [...seen].filter((v) => v % k === 0), top = mult.length ? Math.max(...mult) : 0, wrong = top && top + k !== answer, show = Math.max(answer / k + 1, Math.min(n + 1, 8), wrong && top / k + 1 <= 12 ? top / k + 1 : 0), M = Array.from({ length: show }, (_, i) => (i + 1) * k);
    push(0, [`Bội nhỏ nhất của ${k} bị thiếu`, `The smallest missing multiple of ${k}`], [`Các bội là ${M.slice(0, 4).join(", ")}, … Tìm bội <b>nhỏ nhất</b> không có trong mảng.`, `The multiples are ${M.slice(0, 4).join(", ")}, … Find the <b>smallest</b> one that is not in the array.`]);
    push(0, [`Đáp án của ví dụ này là ${answer}`, `The answer here is ${answer}`], answer > k ? [`Mọi bội nhỏ hơn ${answer} đều có trong mảng, còn ${answer} thì không.`, `Every multiple below ${answer} is in the array, but ${answer} is not.`] : [`Ngay bội đầu tiên, ${k}, đã không có trong mảng.`, `The very first multiple, ${k}, is not in the array.`], { row: 1, upto: answer });
    push(1, wrong ? [`Lấy bội lớn nhất rồi cộng ${k}: ${top + k}, sai`, `Largest multiple plus ${k}: ${top + k}, wrong`] : ["Mỗi bội lại dò cả mảng?", "Search the whole array for each?"], wrong ? [`Bội lớn nhất trong mảng là ${top}, nhưng <b>còn chỗ hổng</b> trước nó: ${answer} bị thiếu.`, `The largest multiple in the array is ${top}, but there is <b>a hole</b> before it: ${answer} is missing.`] : [`Mỗi lần dò đọc tới ${n} số, thử nhiều bội thì tốn <b>O(n²)</b>.`, `Each search reads up to ${n} numbers; over many multiples that is <b>O(n²)</b>.`], wrong ? { row: 1, bad: top + k, hole: answer } : {});
    push(1, ["Thử từ bội nhỏ nhất đi lên", "Try upwards from the smallest"], [`Bội đầu tiên vắng mặt chính là đáp án. Mảng có ${n} số nên trong <b>${n + 1} bội đầu</b> chắc chắn thiếu ít nhất một.`, `The first absent multiple is the answer. The array has ${n} number${es(n)}, so at least one of the <b>first ${n + 1} multiples</b> must be missing.`], { row: 1, upto: 0 });
    push(2, ["Đưa mảng vào tập hợp", "Put the array in a set"], ["Hỏi \"có hay không\" giờ chỉ mất O(1), không phải dò cả mảng.", "Asking \"is it there?\" now takes O(1) instead of a full search."], { row: 1, upto: 0, lines: [0, 1] });
    S.slice(0, 20).forEach((q) => push(2, q.hit ? [`${q.m} có trong mảng: thử ${q.m + k}`, `${q.m} is in the array: try ${q.m + k}`] : [`${q.m} không có: dừng`, `${q.m} is not there: stop`], q.hit ? [`${q.m} + ${k} = ${q.m + k}.`, `${q.m} + ${k} = ${q.m + k}.`] : ["Các bội nhỏ hơn đều đã gặp, nên đây là bội thiếu <b>nhỏ nhất</b>.", "Every smaller multiple was found, so this is the <b>smallest</b> missing one."], { row: 1, upto: q.m, at: q.m, lines: q.hit ? [2, 3] : [2, 4] }));
    end([`Bội thiếu nhỏ nhất: <b>${answer}</b>.`, `The smallest missing multiple: <b>${answer}</b>.`], [`Lập tập hợp rồi thử nhiều nhất n + 1 bội: <b>O(n)</b>. Ở đây chỉ thử ${S.length}.`, `Build the set, then try at most n + 1 multiples: <b>O(n)</b>. Only ${S.length} tried here.`], ["Tìm số nhỏ nhất bị thiếu? <b>Tập hợp</b> rồi đếm từ dưới lên. n số không thể lấp kín n + 1 chỗ. Bài 41 là bản khó hơn.", "Smallest missing number? <b>A set</b>, then count upwards. n numbers cannot fill n + 1 slots. Problem 41 is the harder version."], { row: 1, upto: answer, lines: [4] });
    return { answer, steps, A, k, M };
  },

  draw(st, g, { A, k, M, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const has = new Set(A), cur = st.at;
    note("h1", ["mảng", "array"], { size: 13.5, c: "soft" }); cells("a", A, (v) => (v === cur ? "g1#" : v % k === 0 && st.row ? "g0" : st.row ? "line" : "g0"), { idx: false, max: 50 }); y += 10;
    if (st.row) { note("h2", [`các bội của ${k}`, `multiples of ${k}`], { size: 13.5, c: "soft" }); cells("m", M, (v) => (st.bad ? (v === st.bad ? "red#" : v === st.hole ? "red~" : has.has(v) ? "g0" : "line") : v > st.upto ? "line" : has.has(v) ? (v === cur ? "g1#" : "g0") : "g2#"), { idx: false, max: 46 }); 
    if (st.bad) note("n", [`${st.hole} bị bỏ sót`, `${st.hole} was skipped over`], { size: 14.5, bold: true, c: "red" }); else if (!st.done) note("n", [" ", " "], { size: 14.5 }); }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
