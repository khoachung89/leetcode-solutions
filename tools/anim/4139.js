const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4139, Longest Subsequence With Prime Differences I. The values never matter, only the index gaps, so the longest chain ending at each index extends the best earlier one at a prime distance. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 5, 10, 13, 15, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 20, 11]] },
    ex1: { name: ["Hai chỗ kề nhau", "Two neighbours"], input: [[1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(1, 30))];
  },
  code: [
    "dp = [1] * n",
    "for j in range(n):",
    "    for i in range(j):",
    "        if is_prime(j - i):",
    "            dp[j] = max(dp[j], dp[i] + 1)",
    "return max(dp)",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, pr = (x) => { if (x < 2) return false; for (let p = 2; p * p <= x; p++) if (x % p === 0) return false; return true; };
    const run = (ok) => { const dp = Array(n).fill(1), pv = Array(n).fill(-1); for (let j = 0; j < n; j++) for (let i = 0; i < j; i++) if (ok(i, j) && dp[i] + 1 > dp[j]) { dp[j] = dp[i] + 1; pv[j] = i; } const best = Math.max(...dp), path = []; for (let x = dp.indexOf(best); x >= 0; x = pv[x]) path.unshift(x); return { dp, pv, best, path }; };
    const G = run((i, j) => pr(j - i)), B = run((i, j) => pr(Math.abs(A[i] - A[j]))), answer = G.best; if (answer !== Math.ceil(n / 2)) throw new Error("recorded run differs from half of n rounded up");
    const gaps = G.path.slice(1).map((x, k) => x - G.path[k]), vals = B.path.map((x) => A[x]).join(", ");
    push(0, ["Nhảy từng khoảng nguyên tố trên chỉ số", "Jump by prime gaps between indices"], ["Chọn các chỉ số tăng dần. Hai chỉ số liền kề phải <b>cách nhau một số nguyên tố</b> (2, 3, 5, 7…). Chọn được nhiều nhất bao nhiêu?", "Pick indices in increasing order. Neighbouring picks must be <b>a prime distance apart</b> (2, 3, 5, 7…). How many can we pick?"], {});
    push(0, [`Nhiều nhất là ${answer}`, `The most is ${answer}`], [answer > 1 ? `Chọn chỉ số ${G.path.slice(0, 12).join(", ")}: cách nhau <b>${gaps.slice(0, 12).join(", ")}</b>.` : "Hai chỉ số cách nhau 1, mà <b>1 không phải số nguyên tố</b>. Chỉ chọn được một.", answer > 1 ? `Pick indices ${G.path.slice(0, 12).join(", ")}: the gaps are <b>${gaps.slice(0, 12).join(", ")}</b>.` : "The two indices are 1 apart, and <b>1 is not prime</b>. Only one can be picked."], { path: G.path });
    push(1, B.best !== answer ? [`Lấy hiệu các giá trị thì ra ${B.best}, sai`, `Using value differences gives ${B.best}, wrong`] : ["Đừng lấy hiệu các giá trị", "Do not use the value differences"], [B.best > 1 && sm ? `Dãy ${vals} có <b>hiệu giá trị</b> đều nguyên tố, nhưng đề hỏi khoảng cách <b>chỉ số</b>.` : "Đề hỏi khoảng cách giữa các <b>chỉ số</b>. Giá trị trong mảng không có vai trò gì.", B.best > 1 && sm ? `In ${vals} all <b>value differences</b> are prime, but the task is about gaps between <b>indices</b>.` : "The task is about gaps between <b>indices</b>. The values in the array play no part."], B.best > 1 ? { path: B.path, bad: 1 } : {});
    push(1, ["Dãy kết thúc ở j nối dài dãy nào?", "Which chain can one ending at j extend?"], ["Nối được mọi dãy kết thúc ở i trước đó, miễn <b>j − i là số nguyên tố</b>. Gọi dp[j] là độ dài dãy tốt nhất <b>kết thúc ở j</b>.", "Any chain ending at an earlier i, as long as <b>j − i is prime</b>. Let dp[j] be the best length <b>ending at j</b>."], { lines: [0] });
    for (let j = 0; j < n && (sm || j < 5); j++) { const from = []; for (let i = 0; i < j; i++) if (pr(j - i)) from.push(i); push(2, from.length ? [`dp[${j}] = ${G.dp[G.pv[j]]} + 1 = ${G.dp[j]}`, `dp[${j}] = ${G.dp[G.pv[j]]} + 1 = ${G.dp[j]}`] : [`dp[${j}] = 1`, `dp[${j}] = 1`], from.length ? [`Cách ${from.map((i) => j - i).join(", ")}: nối được từ ${from.join(", ")}. Tốt nhất là nối sau chỉ số <b>${G.pv[j]}</b>.`, `At distance ${from.map((i) => j - i).join(", ")}: it can follow index ${from.join(", ")}. The best is to follow index <b>${G.pv[j]}</b>.`] : j ? ["Phía trước chỉ có chỗ cách 1, mà 1 không nguyên tố. Dãy chỉ gồm chính nó.", "Only a place at distance 1 lies before it, and 1 is not prime. The chain is just itself."] : ["Chưa có gì phía trước, dãy chỉ gồm chính nó.", "Nothing comes before it, so the chain is just itself."], { j, from, best: G.pv[j], f: j + 1, lines: from.length ? [1, 2, 3, 4] : [0, 1] }); }
    end([`dp lớn nhất là <b>${answer}</b>.`, `The largest dp is <b>${answer}</b>.`], ["Mỗi cặp i, j xét một lần: <b>O(n²)</b>.", "Each pair i, j is looked at once: <b>O(n²)</b>."], ["Dãy con có điều kiện giữa hai phần tử liền kề? Nghĩ tới <b>dp kết thúc ở j</b>, như bài 300. Riêng bài này cứ bước 2 là tốt nhất: đáp án bằng <b>n / 2 làm tròn lên</b>.", "A subsequence with a rule between neighbours? Think of <b>dp ending at j</b>, as in problem 300. Here steps of 2 are already the best: the answer is <b>n / 2 rounded up</b>."], { path: G.path, f: n, lines: [5] });
    return { answer, steps, A, n, sm, dp: G.dp };
  },

  draw(st, g, { A, n, sm, dp, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 66; const inP = (i) => st.path && st.path.includes(i), c = st.bad ? "red" : "g2";
    const R = cells("a", A.map(String), (v, i) => (i === st.j ? "g1#" : inP(i) ? c + "#" : st.from && st.from.includes(i) ? (i === st.best ? "g2" : "g0") : st.path || st.from ? "line" : "g0"), { max: 50, h: 36 }), top = R.y - R.h / 2 - 3;
    const arc = (k, i, j, col, w) => g.line(k, R.X(i), top, R.X(j), top, { bend: 12 + (j - i) * 6, arrow: true, c: col, w });
    if (st.from) st.from.forEach((i) => arc("f" + i, i, st.j, i === st.best ? "g2" : "g0", i === st.best ? 3.2 : 1.8));
    if (st.path) st.path.slice(1).forEach((x, k) => arc("p" + k, st.path[k], x, c, 3.2));
    y += 6; if (!st.f && !st.lines) y += 66; else { note("dl", ["dp: dãy dài nhất kết thúc ở đây", "dp: longest chain ending here"], { size: 13.5 }); cells("d", dp.map((v, i) => (i < st.f ? String(v) : "")), (v, i) => (i === st.j ? "g1#" : i === st.best ? "g2" : st.done && v === String(answer) ? "g2#" : v ? "g0" : "line"), { max: 50, h: 32, idx: false }); } }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
