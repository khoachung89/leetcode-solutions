const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3423, Maximum Difference Between Adjacent Elements in a Circular Array. On a circle the last element is also next to the first, so there are exactly n neighbouring pairs. The next index is (i + 1) mod n, which wraps by itself. Viewers play, pause, step or scrub, switch language, change speed and try random circles of 3 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 6, 3, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-5, -10, -5]] },
    ex1: { name: ["Chỉ có hai số", "Just two numbers"], input: [[-100, 100]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => r(-20, 20))];
  },
  code: [
    "n = len(nums)",
    "best = 0",
    "for i in range(n):",
    "    j = (i + 1) % n",
    "    best = max(best, abs(nums[i] - nums[j]))",
    "return best",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, D = A.map((x, i) => Math.abs(x - A[(i + 1) % n])), answer = Math.max(...D), at = D.indexOf(answer), line = Math.max(...D.slice(0, n - 1));
    let plain = Math.abs(A[0] - A[n - 1]); for (let i = 1; i < n; i++) plain = Math.max(plain, Math.abs(A[i] - A[i - 1])); if (plain !== answer) throw new Error("wrap differs from the direct check");
    const ab = (i, f) => { const x = A[i], z = A[(i + 1) % n], q = z < 0 ? `(${f(z)})` : f(z); return `|${f(x)} − ${q}| = ${f(D[i])}`; };
    push(0, ["Các số xếp thành vòng tròn", "The numbers sit on a circle"], ["Tìm <b>chênh lệch lớn nhất</b> giữa hai số kề nhau. Số cuối cũng kề với số đầu.", "Find <b>the largest gap</b> between two neighbours. The last number is also next to the first."], { i: -1, k: 0 });
    push(0, [`Chênh nhiều nhất: ${num(answer)}`, `The largest gap: ${numE(answer)}`], [`Ở cặp ${ab(at, num)}.`, `It is at the pair ${ab(at, numE)}.`], { i: at, k: 0, hit: 1 });
    push(1, line === answer ? ["Đừng quên cặp cuối với đầu", "Do not forget the last and first pair"] : [`Duyệt như hàng thẳng: chỉ thấy ${num(line)}`, `Walking a straight row finds only ${numE(line)}`], [`Hàng thẳng có ${n - 1} cặp và <b>bỏ sót</b> cặp nối số cuối với số đầu: ${ab(n - 1, num)}.`, `A straight row has ${n - 1} pair${es(n - 1)} and <b>misses</b> the one joining the last number to the first: ${ab(n - 1, numE)}.`], { i: n - 1, k: n - 1, miss: 1 });
    push(1, [`Số kế tiếp ở (i + 1) % ${n}`, `The next one is at (i + 1) % ${n}`], [`Vị trí cuối là ${n - 1}: (${n - 1} + 1) % ${n} = <b>0</b>. Phép lấy dư tự quay về đầu, không cần xét riêng.`, `The last position is ${n - 1}: (${n - 1} + 1) % ${n} = <b>0</b>. The remainder wraps to the start by itself, no special case.`], { i: n - 1, k: 0 });
    let best = 0; for (let i = 0; i < n; i++) { const up = D[i] > best; best = Math.max(best, D[i]); const j = (i + 1) % n; push(2, [ab(i, num), ab(i, numE)], [`Cặp vị trí ${i} và ${j}${j ? "" : ", <b>vòng về đầu</b>"}. ${up ? `Lớn nhất tới giờ: <b>${num(best)}</b>.` : `Không vượt ${num(best)}.`}`, `Positions ${i} and ${j}${j ? "" : ", <b>wrapping to the start</b>"}. ${up ? `The largest so far: <b>${numE(best)}</b>.` : `Not above ${numE(best)}.`}`], { i, k: i + 1, best, lines: i ? [2, 3, 4] : [0, 1, 2, 3, 4] }); }
    end([`Chênh lệch lớn nhất: <b>${num(answer)}</b>.`, `The largest gap: <b>${numE(answer)}</b>.`], [`Đúng n cặp, ở đây là ${n}: <b>O(n)</b> thời gian, O(1) bộ nhớ.`, `Exactly n pairs, here ${n}: <b>O(n)</b> time, O(1) memory.`], ["Mảng vòng tròn? Dùng <b>(i + 1) % n</b> để chỉ số tự quay về đầu.", "A circular array? Use <b>(i + 1) % n</b> and the index wraps by itself."], { i: at, k: n, best: answer, hit: 1, lines: [5] });
    return { answer, steps, A, D, answer };
  },

  draw(st, g, { A, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 24; const n = A.length, f = (v) => String(v).replace("-", "−");
    const j = st.i < 0 ? -1 : (st.i + 1) % n, col = st.hit ? "g2" : st.miss ? "red" : "g1";
    const R = ring("a", A.map(f), (v, i) => (i === st.i || i === j ? col + "#" : "g0"), { R: 98, r: 20 });
    D.forEach((d, i) => { const [a, b] = R.at(i), [p, q] = R.at((i + 1) % n), L = Math.hypot(p - a, q - b), u = (p - a) / L * 23, v = (q - b) / L * 23, now = i === st.i; g.line("e" + i, a + u, b + v, p - u, q - v, { c: now ? col : "line", w: now ? 4 : 2, dash: now && st.miss, bend: n === 2 ? 34 : 0 }); if (i < st.k || now) { const [x, z] = R.at(i + .5, n === 2 ? 56 : 98 * Math.cos(Math.PI / n) - 17); g.text("d" + i, x, z, d, { size: 15, bold: true, c: now ? col : "soft" }); } });
    A.forEach((v, i) => { const [x, z] = R.at(i, 130); g.text("x" + i, x, z, i, { size: 12.5, c: "soft" }); });

    y += 20;
    if (st.best !== undefined && !st.done) note("b2", [`lớn nhất tới giờ: ${st.best}`, `largest so far: ${st.best}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
