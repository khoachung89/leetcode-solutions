const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3633, Earliest Finish Time for Land and Water Rides I. Fix the order. The second ride can only end later if the first ride ends later, so the best first ride is simply the one that finishes earliest. Then scan the second kind once, and try the other order the same way. Viewers play, pause, step or scrub, switch language, change speed and try random parks with 1 to 3 rides of each kind.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6], [6, 3], [1, 3], [4, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 8], [4, 1], [6], [3]] },
    ex1: { name: ["Mỗi loại một trò", "One ride of each kind"], input: [[5], [3], [1], [10]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = r(1, 3), b = r(1, 3), f = (n) => arr(n, () => r(1, 9)); return [f(a), f(a), f(b), f(b)];
  },
  code: [
    "def best(first, second):    # lists of (start, duration)",
    "    done = min(s + d for s, d in first)",
    "    return min(max(done, s) + d for s, d in second)",
    "",
    "return min(best(land, water), best(water, land))",
  ],

  record([LS, LD, WS, WD]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const K = [LS.map((s, i) => [s, LD[i]]), WS.map((s, i) => [s, WD[i]])], n = LS.length, m = WS.length, V = [["trên cạn", "dưới nước"], ["land", "water"]], id = (k, i) => (k ? n + i : i), fin = (k, i, j) => Math.max(K[k][i][0] + K[k][i][1], K[1 - k][j][0]) + K[1 - k][j][1];
    let answer = Infinity, bw = null; for (const k of [0, 1]) K[k].forEach((_, i) => K[1 - k].forEach((_, j) => { const f = fin(k, i, j); if (f < answer) { answer = f; bw = [k, i, j]; } }));
    const base = [...K[0], ...K[1]].map(([s, d]) => [s, s + d]), first = (k) => K[k].reduce((b, x, i) => (x[0] + x[1] < K[k][b][0] + K[k][b][1] ? i : b), 0), plan = (k, i, j) => { const R = base.map((x) => [...x]), f = fin(k, i, j); R[id(1 - k, j)] = [f - K[1 - k][j][1], f]; return R; };
    const f0 = first(0), f1 = first(1), e = [K[0][f0][0] + K[0][f0][1], K[1][f1][0] + K[1][f1][1]], both = Math.min(fin(0, f0, f1), fin(1, f1, f0)), top = Math.max(...base.map((x) => x[1]), ...K[1].map((_, j) => fin(0, f0, j)), ...K[0].map((_, j) => fin(1, f1, j)));
    const [bk, bi, bj] = bw, win = { R: plan(bk, bi, bj), a: id(bk, bi), b: id(1 - bk, bj), good: true };
    push(0, ["Chơi hai trò, xong sớm nhất lúc nào?", "Two rides: how early can you finish?"], ["Chơi đúng <b>một</b> trò trên cạn và <b>một</b> trò dưới nước, trò nào trước cũng được. Mép trái mỗi thanh là giờ mở cửa: vào muộn hơn được, sớm hơn thì không.", "Take exactly <b>one</b> land ride and <b>one</b> water ride, in either order. The left end of a bar is the opening time: you may board later, never earlier."], { R: base });
    push(0, [`Sớm nhất: ${num(answer)}`, `The earliest: ${numE(answer)}`], [`Trò ${V[0][bk]} ${bi + 1} trước, xong lúc ${num(base[id(bk, bi)][1])}. Rồi trò ${V[0][1 - bk]} ${bj + 1}, xong lúc <b>${num(answer)}</b>.`, `First ${V[1][bk]} ride ${bi + 1}, done at ${numE(base[id(bk, bi)][1])}. Then ${V[1][1 - bk]} ride ${bj + 1}, done at <b>${numE(answer)}</b>.`], win);
    const tk = fin(0, f0, f1) <= fin(1, f1, f0) ? 0 : 1, ti = tk ? f1 : f0, tj = tk ? f0 : f1;
    push(1, ["Mỗi loại lấy trò xong sớm nhất?", "Take the earliest to finish of each kind?"], both > answer ? [`Ghép trò trên cạn ${f0 + 1} với trò dưới nước ${f1 + 1}: nhanh nhất cũng phải tới <b>${num(both)}</b>, muộn hơn ${num(answer)}. Trò thứ hai không thể chọn như vậy.`, `Pair land ride ${f0 + 1} with water ride ${f1 + 1}: at best that ends at <b>${numE(both)}</b>, later than ${numE(answer)}. The second ride cannot be picked that way.`] : [`Ở đây ghép như vậy được ${num(both)}, tình cờ đúng. Nhưng trò thứ hai phải chờ trò đầu, nên nói chung không thể chọn như vậy.`, `Here that pair gives ${numE(both)}, right by luck. But the second ride waits for the first, so in general it cannot be picked that way.`], { R: plan(tk, ti, tj), a: id(tk, ti), b: id(1 - tk, tj), bad: both > answer });
    push(1, ["Trò đầu xong càng sớm càng tốt", "The sooner the first ride ends, the better"], ["Cố định thứ tự. Trò đầu xong sớm hơn thì trò sau <b>không bao giờ</b> bị trễ hơn. Vậy trò đầu là trò có <b>s + d</b> nhỏ nhất, còn trò sau thì thử hết.", "Fix the order. If the first ride ends sooner, the second is <b>never</b> later for it. So the first ride is the one with the smallest <b>s + d</b>, and every second ride is tried."], { R: base });
    let best = Infinity; const low = [];
    for (const k of [0, 1]) { const f = k ? f1 : f0, d = e[k]; let mine = Infinity;
    push(2, [k ? "Dưới nước trước" : "Trên cạn trước", k ? "Water first" : "Land first"], [`Trò xong sớm nhất là trò ${V[0][k]} ${f + 1}, xong lúc <b>${num(d)}</b>.`, `The earliest to finish is ${V[1][k]} ride ${f + 1}, done at <b>${numE(d)}</b>.`], { R: base, a: id(k, f), best, lines: [0, 1] });
    K[1 - k].forEach(([s, t], j) => { const v = fin(k, f, j), up = v < best; mine = Math.min(mine, v); if (up) best = v; push(2, [`Rồi trò ${V[0][1 - k]} ${j + 1}: xong lúc ${num(v)}`, `Then ${V[1][1 - k]} ride ${j + 1}: done at ${numE(v)}`], [`Vào lúc max(${num(d)}, ${num(s)}) = ${num(Math.max(d, s))}, chơi ${num(t)}.${up ? ` Sớm nhất tới giờ: <b>${num(v)}</b>.` : ""}`, `Board at max(${numE(d)}, ${numE(s)}) = ${numE(Math.max(d, s))}, ride for ${numE(t)}.${up ? ` The earliest so far: <b>${numE(v)}</b>.` : ""}`], { R: plan(k, f, j), a: id(k, f), b: id(1 - k, j), best, lines: [2] }); }); low.push(mine); }
    push(2, [`So hai thứ tự: ${num(low[0])} và ${num(low[1])}`, `Compare the two orders: ${numE(low[0])} and ${numE(low[1])}`], [`Trên cạn trước được ${num(low[0])}, dưới nước trước được ${num(low[1])}. Lấy <b>${num(best)}</b>.`, `Land first gives ${numE(low[0])}, water first gives ${numE(low[1])}. Take <b>${numE(best)}</b>.`], { ...win, best, lines: [4] });
    if (best !== answer) throw new Error("recorded run differs from trying every pair");
    end([`Sớm nhất có thể xong cả hai: <b>${num(answer)}</b>.`, `Both rides can be done by <b>${numE(answer)}</b>.`], ["Mỗi thứ tự quét mỗi loại một lần: <b>O(n + m)</b>, thay cho O(n · m) nếu thử mọi cặp.", "Each order scans each kind once: <b>O(n + m)</b>, instead of O(n · m) for every pair."], ["Kết quả chỉ tăng theo bước đầu? Hãy làm bước đầu <b>xong sớm nhất</b>, rồi thử mọi bước sau. Bài 3635 là bản có dữ liệu lớn.", "If the result only grows with the first step, make that step <b>end as early as possible</b>, then try every second one. Problem 3635 is the version with large input."], { ...win, best, lines: [4] });
    return { answer, steps, n, m, top };
  },

  draw(st, g, { n, m, top, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const spans = (k, list, f = () => "", o = {}) => { const lo = o.lo ?? Math.min(...list.map((s) => s[0])), hi = Math.max(lo + 1, o.hi ?? Math.max(...list.map((s) => s[1]))), pad = o.pad || 20, ww = Math.min(o.w || W - 2 * pad, o.most || 620), x0 = (W - ww) / 2, X = (v) => x0 + (v - lo) / (hi - lo) * ww, h = o.h || 28, top = y, Y = (i) => top + (i + .5) * h; list.forEach(([a, b, t], i) => { const w = Math.max(12, X(b) - X(a)); g.box(k + i, (X(a) + X(b)) / 2, Y(i), w, h - 6, { t: t ?? "", size: 13, bold: true, r: 5, ...look(f(i)) }); }); y = top + list.length * h + 4; const base = y; g.line(k + "ax", x0, base, x0 + ww, base, { c: "line" }); const step = Math.max(1, Math.ceil((hi - lo) / Math.floor(ww / 26))); if (o.ticks !== false) { for (let v = lo; v <= hi; v += step) g.text(k + "t" + v, X(v), base + 11, v, { size: 12.5 }); y = base + 26; } else y += 6; return { X, Y, top, base, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const hue = (i) => (st.a === i ? (st.bad ? "red#" : st.good ? "g2#" : "g1#") : st.b === i ? (st.bad ? "red#" : st.good ? "g2#" : "g1") : st.a !== undefined ? "line" : i < n ? "g0" : "g3");
    const S = spans("t", st.R, hue, { lo: 0, hi: top, pad: 66, h: 32 });
    st.R.forEach((x, i) => { const on = st.a === i || st.b === i; g.text("l" + i, S.X(0) - 8, S.Y(i), i < n ? [`cạn ${i + 1}`, `land ${i + 1}`] : [`nước ${i - n + 1}`, `water ${i - n + 1}`], { size: 13.5, bold: on, a: "end", c: i < n ? "g0" : "g3" }); g.text("r" + i, W - 60, S.Y(i), on ? [`xong ${x[1]}`, `end ${x[1]}`] : "", { size: 13.5, bold: true, a: "start", c: st.bad ? "red" : st.good ? "g2" : "g1" }); });
    g.text("ax", S.X(0) - 8, S.base + 11, ["giờ", "time"], { size: 12.5, a: "end" });
    y += 4;
    if (st.done) ans(String(answer)); else note("b", st.best && st.best < Infinity ? [`sớm nhất tới giờ: ${st.best}`, `earliest so far: ${st.best}`] : [" ", " "], { size: 15, bold: true, c: "g2" });
    g.text("floor", 0, y, "");
  },
};
