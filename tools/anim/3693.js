const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3693, Climbing Stairs II. The cheapest way to stand on a step depends only on where the last jump began, one, two or three steps below. Fill the steps from the bottom, taking the cheapest of those three. Viewers play, pause, step or scrub, switch language, change speed and try random stairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, [4, 9, 2, 8, 1, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, [1, 2, 3, 4]] },
    ex1: { name: ["Bậc nào cũng rẻ", "All steps are cheap"], input: [5, [1, 1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [n, arr(n, () => r(1, 12))];
  },
  code: [
    ["dp[0] = 0", "dp[0] = 0"],
    ["với j = 1 → n:", "for j = 1 → n:"],
    ["    dp[j] = min( dp[j − 1] + 1,   dp[j − 2] + 4,   dp[j − 3] + 9 ) + costs[j − 1]         (bỏ bậc âm)", "    dp[j] = min( dp[j − 1] + 1,   dp[j − 2] + 4,   dp[j − 3] + 9 ) + costs[j − 1]         (skip negative steps)"],
    ["return dp[n]", "return dp[n]"],
  ],

  record([n, C]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = [0], F = [-1], L = []; for (let j = 1; j <= n; j++) { const o = []; for (let q = 1; q < 4 && j - q >= 0; q++) o.push([j - q, D[j - q] + q * q, q]); const m = Math.min(...o.map((v) => v[1])), f = o.find((v) => v[1] === m); D.push(m + C[j - 1]); F.push(f[0]); if (L.length < 12) L.push({ j, o, f }); } const answer = D[n], P = []; if (n < 200) for (let j = n; j >= 0; j = F[j]) P.unshift(j); const one = C.reduce((a, b) => a + b, 0) + n;
    push(0, [`Lên bậc ${num(n)}, mỗi lần 1, 2 hoặc 3 bậc`, `Reach step ${numE(n)}, jumping 1, 2 or 3`], ["Đáp xuống bậc nào thì trả giá bậc đó, cộng <b>bình phương độ dài cú nhảy</b>.", "Landing costs the step's price plus <b>the square of the jump length</b>."], { t: 0 });
    push(0, [`Rẻ nhất: ${num(answer)}`, `The cheapest: ${numE(answer)}`], P.length ? [`Đi qua các bậc <b>${P.join(" → ")}</b>.`, `Through steps <b>${P.join(" → ")}</b>.`] : ["Đi theo đường rẻ nhất.", "Along the cheapest route."], { t: 0, P });
    push(1, ["Cứ đi từng bậc một?", "Just climb one at a time?"], one > answer ? [`Tốn ${num(one)}, hơn ${num(answer)}. Nhảy dài đắt hơn nhưng <b>tránh được bậc đắt</b>.`, `That costs ${numE(one)}, more than ${numE(answer)}. Long jumps cost more but <b>avoid dear steps</b>.`] : ["Lần này đúng, nhưng nhảy dài có thể <b>tránh được bậc đắt</b>.", "Right this time, but a long jump may <b>avoid a dear step</b>."], { t: 0, P: P.length ? Array.from({ length: n + 1 }, (_, i) => i) : [] });
    push(1, ["Thử mọi cách nhảy?", "Try every way to jump?"], ["Số cách tăng theo <b>hàm mũ</b>.", "The number of ways grows <b>exponentially</b>."], { t: 0 });
    push(2, ["Bậc 0 không tốn gì", "Step 0 is free"], ["dp[j] là chi phí nhỏ nhất để <b>đứng ở bậc j</b>.", "dp[j] is the smallest cost to <b>stand on step j</b>."], { t: 1, lines: [0] });
    L.slice(0, 10).forEach((q) => push(2, [`Bậc ${q.j}: ${num(D[q.j])}`, `Step ${q.j}: ${numE(D[q.j])}`], [`min(${q.o.map((v) => num(v[1])).join(", ")}) + ${num(C[q.j - 1])} = <b>${num(D[q.j])}</b>. Nhảy từ bậc ${q.f[0]} là rẻ nhất.`, `min(${q.o.map((v) => numE(v[1])).join(", ")}) + ${numE(C[q.j - 1])} = <b>${numE(D[q.j])}</b>. Jumping from step ${q.f[0]} is cheapest.`], { t: q.j + 1, at: q.j, o: q.o, f: q.f[0], lines: [1, 2] }));
    if (P.length) push(2, ["Lần ngược lại đường đi", "Trace the route back"], [`<b>${P.join(" → ")}</b>.`, `<b>${P.join(" → ")}</b>.`], { t: n + 1, P, lines: [3] });
    end([`Chi phí nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest cost: <b>${numE(answer)}</b>.`], ["Mỗi bậc nhìn lại ba bậc: <b>thời gian tuyến tính</b>.", "Each step looks back at three: <b>linear time</b>."], ["Hỏi về <b>bước cuối cùng</b>: nó bắt đầu từ đâu? Đó là công thức quy hoạch động.", "Ask about <b>the last move</b>: where did it begin? That is the recurrence."], { t: n + 1, P, lines: [3] });
    return { answer, steps, n, C, D };
  },

  draw(st, g, { n, C, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(46, (W - 6) / (n + 1)), up = Math.min(16, 110 / n), X = (i) => W / 2 + (i - n / 2) * c, base = y + 62 + n * up + 24, top = (i) => base - 24 - i * up, P = st.P || [], on = new Set(P);
    for (let i = 0; i <= n; i++) { const h = 24 + i * up, seen = i < st.t, src = st.o && st.o.some((v) => v[0] === i); g.box("s" + i, X(i), base - h / 2, c - 3, h, { r: 3, ...look(on.has(i) ? "g2" : i === st.at ? "g1!" : src ? "g0" : "") }); if (seen) g.text("d" + i, X(i), top(i) + 12, D[i], { size: Math.min(15, c * 0.42), bold: true, c: "ink" }); g.text("n" + i, X(i), base + 11, i, { size: 12.5 }); g.box("c" + i, X(i), base + 33, c - 6, 24, { t: i ? C[i - 1] : "·", size: Math.min(14, c * 0.4), bold: true, r: 5, ...look(i === st.at || (on.has(i) && i) ? "g3!" : i ? "g3" : "~") }); }
    const jump = (k, a, b, col, w, t) => { const x1 = X(a), z1 = top(a) - 4, x2 = X(b), z2 = top(b) - 5; g.line(k, x1, z1, x2 - 3, z2, { c: col, w, arrow: true, bend: 10 + (b - a) * 5, layer: 2 }); };
    if (st.o) st.o.forEach(([i]) => jump("j" + i, i, st.at, i === st.f ? "g2" : "line", i === st.f ? 3 : 1.8)); for (let q = 1; q < P.length; q++) jump("p" + q, P[q - 1], P[q], "g2", 2.8); y = base + 50; note("nn", ["tím: giá bậc; số trong bậc: dp", "purple: step price; number inside: dp"], { size: 13 });
    if (st.o) chips("o", st.o.map(([i, v, q]) => [`từ ${i}: ${D[i]} + ${q * q} = ${v}`, `from ${i}: ${D[i]} + ${q * q} = ${v}`]), (v, i) => (st.o[i][0] === st.f ? "g2!" : ""), { size: 13, h: 26 }); if (st.done) ans([`chi phí ${answer}`, `cost ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
